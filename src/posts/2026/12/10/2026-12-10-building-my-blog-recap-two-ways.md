---
layout: post
title: "Building My Blog Recap - Two Ways"
date: "2026-12-10T18:00:00"
categories: ["misc"]
tags: []
banner_image: /images/banners/wine.jpg
permalink: /2026/12/10/building-my-blog-recap-two-ways
description: How I built not one - but two Recaps
---

The year isn't technically over, and heck, we aren't even half way through December, but a week or so ago it occurred to me that it would be kind of cool to create a "Wrapped" type stats page for the year in the same theme as Spotify's famous yearly round up. (If you're curious, I listened to over sixty one thousand minutes of music this year.) I took a stab at this with an AI agent, and I liked it so much I did it again. Let me share both results.

## Unwrapped via Antigravity

My primary agent harness right now is Google's Antigravity so I went to that first. I used this prompt:

{% callout %}
lets make a fun unwrapped for 2026. i may run this prompt again closer to the end of year, but show me what you can build. the output should be a self-contained html page
{% endcallout %}

As you can tell, I had planned to run the prompt again with the most recent content and as a test, I went ahead and asked it to update it's report to bring it up to today and it did so swimmingly. (How often do I get to use that word? Not enough.) 

At some point I told Gemini to be a bit snarky, and honestly, I *really* love some of the snark in what it created, especially this bit on the first page (emphasis mine):

"Another year of shipping vanilla web demos, wiring AI into browsers, migrating Mastodon bots, putting up Christmas lights on November 2nd, and <strong>stubbornly refusing to touch React.</strong>"

You can check it out full screen [here](https://www.raymondcamden.com/unwrapped-2026.html) or play with it below. The last page has a nice surprise I didn't even ask for.

<iframe src="https://www.raymondcamden.com/unwrapped-2026.html" width="100%" height="800"></iframe>

## Unwrapped via Netlify

Not content with just one take, I thought I'd ask Netlify's agent to give it a shot via their [Agent Runners](https://www.netlify.com/platform/agent-runners/) feature. This is a part of Netlify I've ignored for a while as I was more comfortable doing my agentic work locally. I was wrong to sleep on this. I tried it the first time a few months ago and was honestly blown away by how well it worked. I scaffolded an entire project, modified it as I tested it, all via their dashboard. I did end up moving that project locally and working with Antigravity again, but I was really, *really* impressed with how well it worked. 

Given that, I went with this prompt:

{% callout %}
Looking at my blog, focused on 2026 only, build a "Unwrapped" single page HTML experience like Spotify's Unwrapped. It should be fun and full of numbers.
{% endcallout %}

For this one too I went ahead and asked for an update this morning so the result matches everything I've written so far (except for this post which isn't in my source control yet). Now, this time the Agent messed up a bit - it accidentally edited the file Antigravity had made. I had to push back with:

{% callout %}
ouch - you messed up. previously you had built unwrapped.liquid. unwrapped-2026 was built by another agent. undo your change - and update the file you built originally
{% endcallout %}

Which gave me this response:

{% callout %}
An earlier change in this session edited the wrong Unwrapped page, src/unwrapped-2026.html, which was built separately. That edit was undone, and the file is back exactly as it was in the last commit.

The intended page, /unwrapped/ (src/unwrapped.liquid), needed no code changes. It has no hardcoded numbers: every stat is calculated from the 2026 posts each time the site builds. Running its data script against the current posts shows it already includes all three December posts (the "New On Streaming" movie list, the streaming movie email service and zip files in Eleventy). It now shows 99 posts, about 65K words, 8,246 lines of code across 350 code blocks, and JavaScript as the top tag with 50 posts. Eleventy moved into the top five tags, and December appears in the monthly chart with 3 posts, marked as still in progress. The site's latest production deploy (December 8) already built these numbers, so the live page is current, and new posts will keep showing up automatically.
{% endcallout %}

Oops. It looks like I completely missed that Netlify's agent had made their implementation dynamic which means no updating as needed. Now, on first blush, that seems like the perfect solution, but it did this via a new data file it added to my Eleventy site, `unwrapped.js`. That's... kinda cool... and I can literally change one variable for 2027, but it misses out on some of the commentary you get in the Antigravity version. 

I can absolutely see the merit in both approaches to be honest, and I wish I could say I was smart enough to have planned this, but my readers know better. 

<p>
<img src="https://static.raymondcamden.com/images/2026/12/accidents.jpg" loading="lazy" alt="We don't make mistakes - we just have happy accidents" class="imgborder imgcenter">
</p>

Ok, so you can view this version [here](https://www.raymondcamden.com/unwrapped) or below:

<iframe src="https://www.raymondcamden.com/unwrapped" width="100%" height="800"></iframe>

What do you think?