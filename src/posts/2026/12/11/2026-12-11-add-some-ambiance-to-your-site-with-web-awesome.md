---
layout: post
title: "Add some ambiance to your site with Web Awesome"
date: "2026-12-11T18:00:00"
categories: ["development"]
tags: ["web components"]
banner_image: /images/banners/jeep-stars.jpg
permalink: /2026/12/11/add-some-ambiance-to-your-site-with-web-awesome
description: 
---

This will be a quick post but I just had to share something as it was - as the kids say - totally rad. I've been a fan of Shoelace for a while, a web component UI/UX library. Recently they rebranded as Web Awesome, joined Font Awesome, and absorbed the Eleventy project as well. I keep up to date with their changes and recently this new one caught my attention - [Ambiance](https://webawesome.com/docs/components/ambiance/). 

The Ambiance component inspects the color palette of an image and provides access to palettes as well as suggested colors for contrast and text. If that sounds familiar, it's because it makes use of the awesome [Color Thief](https://lokeshdhakar.com/projects/color-thief/) project I've used many times here. 

As an example of this in action, check out the CodePen below.

<p class="codepen" data-height="500" data-pen-title="WA Ambiance Example" data-default-tab="html,result" data-slug-hash="XJRQZRG" data-user="cfjedimaster" style="height: 500px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; border: 2px solid; margin: 1em 0; padding: 1em;">
  <span>See the Pen <a href="https://codepen.io/cfjedimaster/pen/XJRQZRG">
  WA Ambiance Example</a> by Raymond Camden (<a href="https://codepen.io/cfjedimaster">@cfjedimaster</a>)
  on <a href="https://codepen.io">CodePen</a>.</span>
</p>
<script async src="https://public.codepenassets.com/embed/index.js"></script>

If you look at the code above, you can see the component wrapping the image, and when executed, it sets CSS variables your code can make use of. You can see it in the `ambiance-palette-swatches` div block beneath the image. 

As another example, this one adds a proper contrast to text over a photo. I took their original demo which had one image, added another that was lighter, and you can see how it works to correctly pick the text color. 

<p class="codepen" data-height="500" data-pen-title="Untitled" data-default-tab="html,result" data-slug-hash="OPmGQgg" data-user="cfjedimaster" style="height: 500px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; border: 2px solid; margin: 1em 0; padding: 1em;">
  <span>See the Pen <a href="https://codepen.io/cfjedimaster/pen/OPmGQgg">
  Untitled</a> by Raymond Camden (<a href="https://codepen.io/cfjedimaster">@cfjedimaster</a>)
  on <a href="https://codepen.io">CodePen</a>.</span>
</p>
<script async src="https://public.codepenassets.com/embed/index.js"></script>

Cool, right? One may even say... awesome. 

Alright - so I wanted to try this with some real data. On my [Now](/now) page you can see a portion that shows my most recent Spotify tracks. I used that and modified one of the Ambiance demos to create a track listing where each listing uses a background based on the album art. The data in the CodePen is static so it won't update, but it's a damn beautiful example imho:

<p class="codepen" data-height="500" data-pen-title="Test Ambiance" data-version="2" data-default-tab="result" data-slug-hash="MYmRYbv" data-user="cfjedimaster" style="height: 500px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; border: 2px solid; margin: 1em 0; padding: 1em;">
  <span>See the Pen <a href="https://codepen.io/editor/cfjedimaster/pen/01a25c3b-5f36-7903-b2eb-b0d4887eb6be">
  Test Ambiance</a> by Raymond Camden (<a href="https://codepen.io/cfjedimaster">@cfjedimaster</a>)
  on <a href="https://codepen.io">CodePen</a>.</span>
</p>
<script async src="https://public.codepenassets.com/embed/index.js"></script>

Definitely awesome. Do note that at the time I wrote this, the component was marked Experimental, so it may change over time. If you are using Shoelace, or Web Awesome, I'd love to hear about it!

Photo by <a href="https://unsplash.com/@r3dmax?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Jonatan Pie</a> on <a href="https://unsplash.com/photos/silhouette-of-off-road-car-h8nxGssjQXs?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>