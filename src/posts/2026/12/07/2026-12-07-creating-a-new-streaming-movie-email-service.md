---
layout: post
title: "Creating a New Streaming Movie Email Service"
date: "2026-12-07T18:00:00"
categories: ["development"]
tags: ["movies","javascript"]
banner_image: /images/banners/movies.jpg
permalink: /2026/12/07/creating-a-new-streaming-movie-email-service
description: 
---

Last week I [blogged](https://www.raymondcamden.com/2026/12/02/building-my-own-new-on-streaming-movie-list) about a "new on streaming services" page I added to my blog. You can click that link to learn more about how I built it, or just look at my [Shows](/shows) page to see the end result. I made use of the *excellent* [Movie of the Night](https://www.movieofthenight.com/about/api) API to create it. While that page serves as a great way to see what's available *now*, I also wanted a preview of upcoming releases, and that's what I built next. 

As I mentioned in the previous post, the Movie of the Night service has a [Changes](https://docs.movieofthenight.com/resource/changes#get-changes) API that tells you what's changed on various streaming services. For my previous demo, I focused on items that were newly added. For my new service, I simply switched to upcoming items. 

Like, that's it, the only real change. Of course, I did do a bit more work. I had built that last serverless function in JavaScript, but changed this one to TypeScript as part of my goal of getting more comfortable with the language. The other change was to set it up as a Netlify scheduled function instead of a regular HTTP driven one. This mainly comes down to how I exported my config. It went from this:

```js
export const config = {
  path:"/api/streaming-movies"
}
```

To this:

```ts
export const config: Config = {
  schedule: '0 12 * * 0'
};
```

That's a CRON schedule set for Sunday at 12PM UTC (which for me was 6AM).

In my API call, I changed `change_type` to `upcoming`, but outside of that, nothing else changed there. I'm still filtering to movies and a list of streaming services I'm currently subscribed to. 

```ts
const API_URL = "https://api.movieofthenight.com/v4/changes?country=us&change_type=upcoming&item_type=show&show_type=movie&catalogs=" + CATALOGS.join(',');
```

The next change was to filter to items set to be released in the next seven days:

```ts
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
```

I'm a little bit unsure about that part as the docs don't say this is exactly when it's being released, but it seems to be working so far. 

That's the data changes, the next part involved creating an email for the serverless function. I decided to use [Mailgun](https://www.mailgun.com/) as their free tier would be easily within my limits. They have SDKs, but their REST API was simple enough so I just used that:

```ts
async function sendEmail(body:string) {

    const form = new FormData();
    form.append('from', 'Mailgun Sandbox <postmaster@raymondcamden.mailgun.org>');
    form.append('to', 'Raymond Camden <raymondcamden@gmail.com>');
    form.append('subject', 'Upcoming Streaming Releases');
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
```

The only real issue was that I had to go into Gmail and create a filter just for the email to not be sent to spam. I assume this is simply due to me being on the free tier, in their "sandbox", and wouldn't be an issue at all with a paid account, but as I'm cheap, it was worth the effort. Once I got that key, it was then a simple matter of creating the HTML email. I've already got one that went out yesterday and you can see it below:

<p>
<img src="https://static.raymondcamden.com/images/2026/12/movie1.jpg" loading="lazy" alt="Email that my service created." class="imgborder imgcenter">
</p>

By the way, what is right below the fold in the image above is "Batman: Knightfall Part 1", which I've been waiting to see so already this little service is making me happy!

If you want to see the complete source of the function, it's up on my repo here: <https://github.com/cfjedimaster/raymondcamden2023/blob/main/netlify/functions/upcoming-streaming-movies/upcoming-streaming-movies.mts>

