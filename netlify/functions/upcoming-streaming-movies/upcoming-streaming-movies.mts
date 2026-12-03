import type { Config, Context } from '@netlify/functions';

const MGKEY:string = process.env.MAILGUNKEYU;

/*
catalogs is how we filter to services I care about, _and_ handle filtering to 
free or subscription
*/
const CATALOGS = [
        'netflix.subscription', 'hulu.subscription', 'disney.subscription', 
        'peacock.subscription', 'paramount.subscription',  'prime.subscription', 
        'hbo.subscription', 'apple.subscription'
    ];

const API_URL = "https://api.movieofthenight.com/v4/changes?country=us&change_type=upcoming&item_type=show&show_type=movie&catalogs=" + CATALOGS.join(',');
const MAX_API_CALLS = 5;

async function sendEmail(body:string) {

    const form = new FormData();
    form.append('from', 'Mailgun Sandbox <postmaster@raymondcamden.mailgun.org>');
    form.append('to', 'Raymond Camden <raymondcamden@gmail.com>');
    form.append('subject', 'Upcoming Streaming Releases');
    //form.append('text', body);
    form.append('html', body);

    console.log('r u fuckiong there');
    let req = await fetch('https://api.mailgun.net/v3/raymondcamden.mailgun.org/messages', {
        method:'POST',
        headers: {
            Authorization: 'Basic ' + Buffer.from(`api:${MGKEY}`).toString('base64')
        },
        body: form
    });
    console.log('req?', req.ok);

    if(!req.ok) {
        throw new Error(`Mailgun error ${req.status}: ${await req.text()}`);
    }

    return;
}

function formatDate(unixTimestamp) {
    const date = new Date(unixTimestamp * 1000);
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

function escapeHtml(value:string) {
    return value.replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

type UpcomingShow = {
    title: string;
    overview?: string;
    images?: {
        horizontalPoster?: { w720?: string };
        horizontalBackdrop?: { w720?: string };
        verticalPoster?: { w480?: string };
    };
    streaming: { name: string; link: string };
    timestamp: number;
};

async function fetchStreamingData(apiKey:string) {
    const url = new URL(API_URL);
    url.searchParams.set("from", String(Math.floor(Date.now() / 1000) - 7 * 24 * 60 * 60));
    const headers = { "x-api-key": apiKey };
    const result = { changes: [], shows: [] };

    for (let call = 0; call < MAX_API_CALLS; call++) {
        const response = await fetch(url, { headers });
        if (!response.ok) {
            throw new Error(`Movie of the Night API returned ${response.status}`);
        }

        const page = await response.json();
        result.changes.push(...page.changes);

        const shows = Array.isArray(page.shows)
            ? page.shows.map(show => ({ ...show, showId: show.showId ?? show.id }))
            : Object.entries(page.shows).map(([showId, show]) => ({ ...show, showId }));
        result.shows.push(...shows);

        if (!page.hasMore || call === MAX_API_CALLS - 1) break;
        if (!page.nextCursor) {
            throw new Error("Movie of the Night API indicated more results without a nextCursor");
        }

        url.searchParams.set("cursor", page.nextCursor);
    }

    return result;
}

export default async (req: Request, context: Context) => {

    let movieOfTheNightKey = process.env.MOVIEOFTHENIGHTKEY;
    let data = await fetchStreamingData(movieOfTheNightKey);
    let showsById = new Map(data.shows.map(show => [show.showId, show]));

    /*
    do a crap ton of filtering/mapping. i also discovered that changes had duplicate results. not sure why.
    note - i now filter by service, so this may not be needed...
    */
    let seen = new Set();
    const maxTimestamp = Date.now() + 7 * 24 * 60 * 60 * 1000;

    let filteredShows: UpcomingShow[] = data.changes.filter(change => {
        const numericTimestamp = Number(change.timestamp);
        const timestamp = Number.isFinite(numericTimestamp)
            ? numericTimestamp < 1e12 ? numericTimestamp * 1000 : numericTimestamp
            : Date.parse(change.timestamp);
        if (timestamp > maxTimestamp) return false;
        if (seen.has(change.showId)) return false;
        seen.add(change.showId);
        return true;
    }).map(change => {
        let show = showsById.get(change.showId);

        return {
            title: show.title,
            overview: show.overview,
            images: show.imageSet,
            streaming: {
                name: change.service.name,
                link: change.link
            },
            timestamp: change.timestamp
        };
    });

    filteredShows = filteredShows.slice(0,50);
    let email = `
<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Upcoming Streaming Releases</title>
</head>
<body style="margin:0;padding:24px 12px;background-color:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        <tr>
            <td align="center">
                <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;border-collapse:collapse;">
                    <tr>
                        <td style="padding:8px 0 20px;">
                            <h1 style="margin:0;font-size:26px;line-height:1.2;color:#111827;">Upcoming Streaming Releases</h1>
                            <p style="margin:8px 0 0;font-size:15px;line-height:1.5;color:#6b7280;">New movies arriving on your streaming services</p>
                        </td>
                    </tr>
    `;

    if (filteredShows.length === 0) {
        email += `
                    <tr>
                        <td style="padding:20px;background-color:#ffffff;border:1px solid #e5e7eb;border-radius:8px;font-size:15px;line-height:1.5;">
                            No upcoming releases found.
                        </td>
                    </tr>
        `;
    }

    filteredShows.forEach(show => {
        const title = escapeHtml(show.title);
        const link = escapeHtml(show.streaming.link);
        const imageUrl = show.images?.horizontalPoster?.w720
            ?? show.images?.horizontalBackdrop?.w720
            ?? show.images?.verticalPoster?.w480;
        const image = imageUrl
            ? `<tr><td><a href="${link}" target="_blank" rel="noopener"><img src="${escapeHtml(imageUrl)}" alt="${title}" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:8px 8px 0 0;"></a></td></tr>`
            : '';

        email += `
                    <tr>
                        <td style="padding:0 0 16px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background-color:#ffffff;border:1px solid #e5e7eb;border-radius:8px;">
                                ${image}
                                <tr>
                                    <td style="padding:16px 18px 18px;">
                                        <h2 style="margin:0;font-size:20px;line-height:1.3;">
                                            <a href="${link}" target="_blank" rel="noopener" style="color:#111827;text-decoration:none;">${title}</a>
                                        </h2>
                                        <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#4b5563;">
                                            Streaming on <strong>${escapeHtml(show.streaming.name)}</strong> &bull; ${escapeHtml(formatDate(show.timestamp))}
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
        `;
    });

    email += `
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
    `;

    await sendEmail(email);

};

export const config: Config = {
  schedule: '0 12 * * 0'
};
