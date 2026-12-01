import { getStore } from "@netlify/blobs";

const CACHE_MAX = 12 * 60 * 60 * 1000;
const CACHE_KEY = "filtered-shows";

/*
catalogs is how we filter to services I care about, _and_ handle filtering to 
free or subscription
*/
const CATALOGS = [
        'netflix.subscription', 'hulu.subscription', 'disney.subscription', 
        'peacock.subscription', 'paramount.subscription',  'prime.subscription', 
        'hbo.subscription', 'apple.subscription'
    ];

const API_URL = "https://api.movieofthenight.com/v4/changes?country=us&change_type=new&item_type=show&show_type=movie&catalogs=" + CATALOGS.join(',');
const MAX_API_CALLS = 5;


export async function fetchStreamingData(apiKey) {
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

export default async (req, context) => {
    const cacheStore = getStore("streaming-movies");
    const refresh = new URL(req.url).searchParams.toString() !== "";

    if (!refresh) {
        const cached = await cacheStore.get(CACHE_KEY, { type: "json" });
        if (cached && Date.now() - new Date(cached.date).getTime() < CACHE_MAX) {
            return Response.json(cached.filteredShows);
        }
    }

    let movieOfTheNightKey = process.env.MOVIEOFTHENIGHTKEY;
    let data = await fetchStreamingData(movieOfTheNightKey);
    let showsById = new Map(data.shows.map(show => [show.showId, show]));

    /*
    do a crap ton of filtering/mapping. i also discovered that changes had duplicate results. not sure why.
    note - i now filter by service, so this may not be needed...
    */
    let seen = new Set()

    let filteredShows = data.changes.filter(change => {
        if (seen.has(change.showId)) return false;
        seen.add(change.showId);
        return true;
    }).map(change => {
        let s = {};
        let show = showsById.get(change.showId);

        s.title = show.title;
        s.overview = show.overview;
        s.images = show.imageSet;

        s.streaming = {
            name: change.service.name,
            link: change.link
        }

        s.timestamp = change.timestamp;
        return s;
        
    });

    await cacheStore.setJSON(CACHE_KEY, { filteredShows, date: new Date() });

    return Response.json(
        filteredShows
    );
};

export const config = {
  path:"/api/streaming-movies"
}