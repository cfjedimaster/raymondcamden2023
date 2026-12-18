---
layout: post
title: "Adding WebMCP to My Blog (and testing Napster's Omniagent)"
date: "2026-12-18T18:00:00"
categories: ["development"]
tags: ["generative ai"]
banner_image: /images/banners/mcp.png
permalink: /2026/12/18/adding-webmcp-to-my-blog-and-testing-napsters-omniagent
description: A look at WebMCP and my blog. I also talk about Napster's cool stuff!
---

[WebMCP](https://webmcply.com/what-is-webmcp) has been around for a little while now, but I've refrained from playing with it because it suffered from a bit of a chicken and egg problem. First, it was only supported on Chrome, behind a flag, and then most importantly, there wasn't a real nice way to see it in action, outside of a Chrome extension. This is all still the case, but support is coming, and there's ways to use it now (via a shim) that are *really* compelling. 

This post won't be a "What is/Intro to" type thing. I'm actually going to be giving a presentation on the topic January 12th. This will be online, open to the world, etc. etc., and as soon as I can share the link, I'll do so. I do want to give a quick "what is this and why do you care" introduction, so take the following with a bit of salt - it's still new to me as well.

WebMCP allows you to define tools on your site for agents. To be clear, these are tools meant for an agent using your site, not for a random GenAI API call to use when it hits your site. Right now an agent has to suck down the HTML, parse it, and attempt to understand it. Agents actually do a great job with this. But in terms of actually *using* your site, it's a different matter. 

WebMCP would allow an agent browsing the site with you to more easily do things like search for products, add things to your cart, answer questions, and so forth. Think of the AI customer service agents you see on a lot of sites. They're normally powered by a collection of data (think RAG) to help you use the site. WebMCP makes this much more powerful as it provides direct access to working with your site. 

With a basic JavaScript API, you can define a tool like so:

```js
if ("modelContext" in document) {
  document.modelContext.registerTool({
    name: "get_cats",
    title: "Get Cats",
    description: "Returns a list of cats with their name, age, and favorite activity.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    async execute() {
      const cats = [
        { name: "Pig", age: 5, favorite: "sleeping on keyboards" },
        { name: "Zelda", age: 3, favorite: "knocking things off tables" },
        { name: "Luna", age: 8, favorite: "staring out the window" }
      ];
      return { content: [{ type: "text", text: JSON.stringify(cats) }] };
    }
  });
}
```

You can see the API check and then the tool definition as a collection of metadata and the actual logic (the `execute` part). Tools can accept arguments as well and the agent would pass this to the `execute` method:

```js
document.modelContext.registerTool({
  name: "get_cats",
  title: "Get Cats",
  description: "Returns a list of cats, optionally filtered by max age.",
  inputSchema: {
    type: "object",
    properties: {
      maxAge: { type: "number", description: "Only return cats this age or younger" }
    }
  },
  annotations: { readOnlyHint: true },
  async execute({ maxAge }) {
    const cats = [
      { name: "Pig", age: 5, favorite: "sleeping on keyboards" },
      { name: "Zelda", age: 3, favorite: "knocking things off tables" },
      { name: "Luna", age: 8, favorite: "staring out the window" }
    ];
    const result = maxAge != null ? cats.filter(c => c.age <= maxAge) : cats;
    return { content: [{ type: "text", text: JSON.stringify(result) }] };
  }
});
```

Those two examples are mostly static, so how about a real one? I was doing some testing with Napster (more on that below) and scaffolded a set of tools for my blog:

* `posts.search` - searches my site
* `posts.listCategories` - list categories for my content
* `site.navigate` - this would be used by an agent to navigate to a particular post
* `posts.getRecent` - as you can probably guess - gets my most recent content
* `newsletter.subscribe` - wrapper to subscribe to my blog

All of this is live in my [blog's repo](https://github.com/cfjedimaster/raymondcamden2023), but let's look at search as I think it's the most interesting:

```js
    // 1. Search blog posts via Algolia
    document.modelContext.registerTool({
        name: 'posts.search',
        description:
            'Search Raymond Camden\'s blog posts by keyword or topic. Returns matching post titles, relative URLs (which can be passed to site.navigate), publication dates, and short excerpts, plus a link to the full search page.',
        inputSchema: {
            type: 'object',
            properties: {
                query: {
                    type: 'string',
                    description: 'Search keywords or phrase (e.g. "eleventy", "web components", "generative ai").',
                },
                limit: {
                    type: 'integer',
                    minimum: 1,
                    maximum: 20,
                    description: 'Maximum number of matching posts to return (default 5).',
                },
            },
            required: ['query'],
        },
        annotations: {
            readOnlyHint: true,
            idempotentHint: true,
        },
        async execute({ query, limit = 5 }) {
            const trimmed = typeof query === 'string' ? query.trim() : '';
            if (!trimmed) {
                return textResult({ error: 'Search query cannot be empty.' });
            }

            const hitsPerPage = Math.min(Math.max(Number(limit) || 5, 1), 20);
            const endpoint = `https://${ALGOLIA_APP_ID}-dsn.algolia.net/1/indexes/${ALGOLIA_INDEX}/query`;

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Algolia-Application-Id': ALGOLIA_APP_ID,
                    'X-Algolia-API-Key': ALGOLIA_SEARCH_KEY,
                },
                body: JSON.stringify({
                    query: trimmed,
                    hitsPerPage,
                    attributesToRetrieve: ['title', 'url', 'date', 'categories', 'tags'],
                    attributesToSnippet: ['content:30'],
                }),
            });

            if (!response.ok) {
                throw new Error(`Search request failed (${response.status})`);
            }

            const data = await response.json();
            const results = (data.hits || []).map((hit) => ({
                title: hit.title,
                url: hit.url ? normalizeSitePath(hit.url) : '',
                date: hit.date ? new Date(hit.date).toISOString().slice(0, 10) : '',
                categories: hit.categories || [],
                snippet: stripHtml(hit._snippetResult?.content?.value || ''),
            }));

            return textResult({
                query: trimmed,
                totalMatches: data.nbHits ?? results.length,
                searchPageUrl: `/search/?search=${encodeURIComponent(trimmed)}`,
                results,
            });
        },
    });
```

Starting at the top, I think the metadata is fairly self-explanatory, but the `execute` part is where it gets cool, basically replicating what my main search does, but tailored for an agent. It's wrapping Algolia so all the logic and power there is of course then available to the agent. 

## But can you use it? 

Ok... so you're asking now (or I assume you are!), how do you actually try this? 

First, Google's [WebMCP](https://developer.chrome.com/docs/ai/webmcp) page is the best place to check for docs and status. As of today, it's still going to be behind a flag (scroll down to the [Getting Started](https://developer.chrome.com/docs/ai/webmcp#get_started) for information on what to flip). 

I've done that for my Chrome, and once enabled, you can see and test this in DevTools, specifically the Application tab:

<p>
<img src="https://static.raymondcamden.com/images/2026/12/mcp1.jpg" loading="lazy" alt="DevTools" class="imgborder imgcenter">
</p>

In the screenshot above, you can see each individual tool. If you click one, you get more information and a quick way to test:

<p>
<img src="https://static.raymondcamden.com/images/2026/12/mcp2.jpg" loading="lazy" alt="DevTools - Search tool" class="imgborder imgcenter">
</p>

In the portion that says `query` I can enter a phrase and hit `Run tool`. Doing so adds it to the list of calls on top. You can then click to inspect input, output, etc. Let me just say, and if you watched my [live stream](https://www.youtube.com/live/gmvrzCJsznM?si=FZH9cwyHC4sOku7z) you saw this, the UX in this tool is really frustrating. You end up moving panels around quite a bit. I also noticed that clicking on output was *very* sticky/unresponsive. Honestly it was frustrating as heck. I hope it gets addressed and honestly I should file a bug report, but it was just a pain in the rear to actually use. It works... yes... but as I said, painful. You can see the raw output below:

<p>
<img src="https://static.raymondcamden.com/images/2026/12/mcp3.jpg" loading="lazy" alt="DevTools - Tool result" class="imgborder imgcenter">
</p>

Another option I'll share is the [WebMCP Tool Inspector](https://chromewebstore.google.com/detail/webmcp-model-context-tool/gbpdfapgefenggkahomfgkhfehlcenpd) Chrome extension. Once installed, it not only flags sites using WebMCP in the toolbar, it lets you test as well:

<p>
<img src="https://static.raymondcamden.com/images/2026/12/mcp4.jpg" loading="lazy" alt="Chrome Extension" class="imgborder imgcenter">
</p>

The extension also supports integrating Gemini (with your key), but I've never been able to actually get it working.

## Ok - but can you REALLY use it?

Alright, so the examples above demonstrated how to use it via devtools and extensions, both things normal users won't do. Oh and also with a flag turned on in Chrome, again, not something any normal person is going to have. (Yes, I'm saying none of you, or myself, is normal. I think we're used to that. ;) 

Turns out [Napster](https://www.napster.com/) has a very compelling take on this. Their [developer platform](https://www.napster.com/developer) lets you create virtual agents (what they call Omniagents) that contain a lot of what you would expect - a face, voice, personality and directions - but even better they can integrate with WebMCP - and even **more** better their platform has a shim for WebMCP which makes the feature "just work" in all browsers. 

I used the prompt from their [docs](https://developers.napster.com/docs) in Google Antigravity (after switching to a branch) and with it I was able to create an agent for my blog. I used a picture of my face for the agent, and one of the custom voices, and within thirty minutes had it running. I did *not* spend any time after that tweaking and such, but it was enough to get it running. You can see my ugly mug in the corner there, and what's not obvious in the screenshot is that the avatar is "alive", ie slightly moving like a real person.

<p>
<img src="https://static.raymondcamden.com/images/2026/12/mcp5.jpg" loading="lazy" alt="Napster agent" class="imgborder imgcenter">
</p>

It integrates with your mic so you can speak to it. I was able to ask about my content and have it load results when requested. 

I only did this as a test locally, but if you hit up their [docs](https://developers.napster.com/docs), you can use their avatar yourself. While there, if you've got the flag enabled in Chrome, you can see the tools they support as well. 

This is just a tiny peek at the Napster platform, and in preparation for my talk next year I've got a more fleshed out demo I hope to share. 

## Will this take off?

I think it's fair to ask - is WebMCP going to take off? I am *notoriously* bad at predicting the future. My gut says that MCP is incredibly useful and WebMCP extends that same idea to the web platform and so - surely - it will be successful. The proof is going to be in client support. Tools like Napster's agents are a great example of where this works, and if more adopt support, I think we could see this being useful. 

I'll also add that I feel like something like this would be *incredibly* useful for dashboards and complex portals. Right now when I build something on GCP for example, I'll ask my agent to give me a dumb simple set of steps to do on Google's dashboard. Not because I *couldn't* do it myself, but with the dashboard being so complex, I'd rather have it be as simple as possible. As always, I'd love to know what you think, so leave me a comment below. (If you haven't already signed out for the year!)


