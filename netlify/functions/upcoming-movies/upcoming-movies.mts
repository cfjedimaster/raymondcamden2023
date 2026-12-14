import type { Config, Context } from '@netlify/functions';

const MGKEY = process.env.MAILGUNKEY;
const TMDB_KEY = process.env.TMDB_KEY;

export async function getUpcomingMovies() {
  const resp = await fetch(
    "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1&region=US",
    {
      headers: {
        "Authorization": `Bearer ${TMDB_KEY}`,
        "accept": "application/json",
      },
    },
  );

  return await resp.json();
}


async function sendEmail(body:string) {

    const form = new FormData();
    form.append('from', 'Mailgun Sandbox <postmaster@raymondcamden.mailgun.org>');
    form.append('to', 'Raymond Camden <raymondcamden@gmail.com>');
    form.append('subject', 'Upcoming Movies');
    form.append('html', body);

    let req = await fetch('https://api.mailgun.net/v3/raymondcamden.mailgun.org/messages', {
        method:'POST',
        headers: {
            Authorization: 'Basic ' + Buffer.from(`api:${MGKEY}`).toString('base64')
        },
        body: form
    });

    if(!req.ok) {
        throw new Error(`Mailgun error ${req.status}: ${await req.text()}`);
    }

    return;
}

function formatReleaseDate(releaseDate?:string) {
    if (!releaseDate) return 'Date TBD';
    const date = new Date(`${releaseDate}T00:00:00`);
    if (Number.isNaN(date.getTime())) return escapeHtml(releaseDate);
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


export default async (req: Request, context: Context) => {
    const movies = await getUpcomingMovies();
    let html = `
<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Upcoming Movies</title>
</head>
<body style="margin:0;padding:24px 12px;background-color:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        <tr>
            <td align="center">
                <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;border-collapse:collapse;">
                    <tr>
                        <td style="padding:8px 0 20px;">
                            <h1 style="margin:0;font-size:26px;line-height:1.2;color:#111827;">Upcoming Movies</h1>
                            <p style="margin:8px 0 0;font-size:15px;line-height:1.5;color:#6b7280;">New movies coming soon to theaters</p>
                        </td>
                    </tr>
    `;

    if (!Array.isArray(movies.results) || movies.results.length === 0) {
        html += `
                    <tr>
                        <td style="padding:20px;background-color:#ffffff;border:1px solid #e5e7eb;border-radius:8px;font-size:15px;line-height:1.5;">
                            No upcoming movies found.
                        </td>
                    </tr>
        `;
    }

    movies.results.forEach((m) => {
        const title = escapeHtml(m.title ?? 'Untitled');
        const overview = escapeHtml(m.overview ?? '');
        const link = `https://www.themoviedb.org/movie/${encodeURIComponent(String(m.id))}`;
        const image = m.poster_path
            ? `<tr><td><a href="${link}" target="_blank" rel="noopener"><img src="https://image.tmdb.org/t/p/w500${escapeHtml(m.poster_path)}" alt="${title}" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:8px 8px 0 0;"></a></td></tr>`
            : '';

        html += `
                    <tr>
                        <td style="padding:0 0 16px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background-color:#ffffff;border:1px solid #e5e7eb;border-radius:8px;">
                                ${image}
                                <tr>
                                    <td style="padding:16px 18px 18px;">
                                        <h2 style="margin:0;font-size:20px;line-height:1.3;">
                                            <a href="${link}" target="_blank" rel="noopener" style="color:#111827;text-decoration:none;">${title}</a>
                                        </h2>
                                        ${overview ? `<p style="margin:10px 0 0;font-size:14px;line-height:1.5;color:#4b5563;">${overview}</p>` : ''}
                                        <p style="margin:10px 0 0;font-size:14px;line-height:1.5;color:#4b5563;">
                                            Releases <strong>${formatReleaseDate(m.release_date)}</strong>
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
        `;
    });

    html += `
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
    `;

    await sendEmail(html);

};

export const config: Config = {
  schedule: '0 12 * * 0'
};
