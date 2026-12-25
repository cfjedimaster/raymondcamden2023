---
layout: post
title: "The Twelve (Generative) Days of Christmas - 2026 Edition"
date: "2026-12-25T18:00:00"
categories: ["Uncategorized"]
tags: []
banner_image: /images/banners/cat_tree.jpg
permalink: /2026/12/25/the-twelve-generative-days-of-christmas-2026-edition
description: 
---

Blogging on Christmas Day? Horrible, I know, but we actually celebrated yesterday so today is literally just football, video games, and a Chinese buffet tonight. I don't really have a team I'm rooting for in the game on right now, so I thought I'd do a quick update to a series I've done a few years now - using AI to generate images based on the 12 Days of Christmas. 

I first did this in [2023](https://www.raymondcamden.com/2023/12/08/the-twelve-generative-days-of-christmas), then again in [2024](https://www.raymondcamden.com/2023/12/08/the-twelve-generative-days-of-christmas), and [last year](https://www.raymondcamden.com/2025/12/19/the-twelve-generative-days-of-christmas-2025-edition) as well.

The first year I didn't provide any context to the prompt, just the line from the song, but in my more recent years I've added that to help inmprove the results. I did the same this year and used this prompt:

{% callout %}
I want you to generate one image for each line of the 12 days of Christmas. You should consider the prompt something like this:

Generate a Christmas-themed image based on this line from the 12 Days of Xmas: (LINE)

When you generate them, I’d like to see them above, and get a zip of the 12 images i can download.
{% endcallout %}

The three tools I used this year were:

* Gemini, but specifically the OSX desktop app
* Facebook Muse, which I've used a *heck* of a lot the past two months
* ChatGPT's web interface, which I have not used in nearly two years

As you can tell by the prompt, I asked each tool to generate a zip. I took that zip, uploaded it to my S3 bucket, and used Google Antigravity to handle writing out the HTML to render all the images below. It also took it upon itself to add a lightbox effect using [Lightbox2](https://lokeshdhakar.com/projects/lightbox2/). I almost reverted that as I wanted it a bit simpler, but the effect worked well so I kept it. I'm also using Cloudinary to generate the nicely sized images you see *before* the lightbox. 

The images are great, but shockingly, numbers are *still* a problem. Every single model messed up at least one image in terms of getting the right number of items. In theory, I could push back and ask for a revision, but I wanted you to see the images as they were generated. I'll also note Muse would only generate 4 images at a time, but I was able to simply ask it to continue as each batch was made, and in the end the zip it made had everything. 

Anyway, enjoy, and Merry Christmas!

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.5/css/lightbox.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.5/js/lightbox-plus-jquery.js"></script>

## Gemini

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/01-partridge-in-a-pear-tree.jpg" data-lightbox="gemini-1" data-title="Gemini - partridge in a pear tree">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/01-partridge-in-a-pear-tree.jpg" alt="Gemini - partridge in a pear tree" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/02-turtle-doves.jpg" data-lightbox="gemini-2" data-title="Gemini - two turtle doves">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/02-turtle-doves.jpg" alt="Gemini - two turtle doves" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/03-french-hens.jpg" data-lightbox="gemini-3" data-title="Gemini - three French hens">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/03-french-hens.jpg" alt="Gemini - three French hens" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/04-calling-birds.jpg" data-lightbox="gemini-4" data-title="Gemini - four calling birds">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/04-calling-birds.jpg" alt="Gemini - four calling birds" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/05-golden-rings.jpg" data-lightbox="gemini-5" data-title="Gemini - five golden rings">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/05-golden-rings.jpg" alt="Gemini - five golden rings" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/06-geese-a-laying.jpg" data-lightbox="gemini-6" data-title="Gemini - six geese a-laying">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/06-geese-a-laying.jpg" alt="Gemini - six geese a-laying" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/07-swans-a-swimming.jpg" data-lightbox="gemini-7" data-title="Gemini - seven swans a-swimming">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/07-swans-a-swimming.jpg" alt="Gemini - seven swans a-swimming" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/08-maids-a-milking.jpg" data-lightbox="gemini-8" data-title="Gemini - eight maids a-milking">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/08-maids-a-milking.jpg" alt="Gemini - eight maids a-milking" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/09-ladies-dancing.jpg" data-lightbox="gemini-9" data-title="Gemini - nine ladies dancing">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/09-ladies-dancing.jpg" alt="Gemini - nine ladies dancing" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/10-lords-a-leaping.jpg" data-lightbox="gemini-10" data-title="Gemini - ten lords a-leaping">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/10-lords-a-leaping.jpg" alt="Gemini - ten lords a-leaping" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/11-pipers-piping.jpg" data-lightbox="gemini-11" data-title="Gemini - eleven pipers piping">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/11-pipers-piping.jpg" alt="Gemini - eleven pipers piping" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/12-drummers-drumming.jpg" data-lightbox="gemini-12" data-title="Gemini - twelve drummers drumming">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-gemini/12-drummers-drumming.jpg" alt="Gemini - twelve drummers drumming" loading="lazy">
</a>
</p>

## ChatGPT

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/01_partridge_in_a_pear_tree.png" data-lightbox="chatgpt-1" data-title="ChatGPT - partridge in a pear tree">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/01_partridge_in_a_pear_tree.png" alt="ChatGPT - partridge in a pear tree" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/02_two_turtle_doves.png" data-lightbox="chatgpt-2" data-title="ChatGPT - two turtle doves">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/02_two_turtle_doves.png" alt="ChatGPT - two turtle doves" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/03_three_french_hens.png" data-lightbox="chatgpt-3" data-title="ChatGPT - three French hens">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/03_three_french_hens.png" alt="ChatGPT - three French hens" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/04_four_calling_birds.png" data-lightbox="chatgpt-4" data-title="ChatGPT - four calling birds">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/04_four_calling_birds.png" alt="ChatGPT - four calling birds" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/05_five_golden_rings.png" data-lightbox="chatgpt-5" data-title="ChatGPT - five golden rings">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/05_five_golden_rings.png" alt="ChatGPT - five golden rings" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/06_six_geese_a_laying.png" data-lightbox="chatgpt-6" data-title="ChatGPT - six geese a-laying">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/06_six_geese_a_laying.png" alt="ChatGPT - six geese a-laying" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/07_seven_swans_a_swimming.png" data-lightbox="chatgpt-7" data-title="ChatGPT - seven swans a-swimming">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/07_seven_swans_a_swimming.png" alt="ChatGPT - seven swans a-swimming" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/08_eight_maids_a_milking.png" data-lightbox="chatgpt-8" data-title="ChatGPT - eight maids a-milking">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/08_eight_maids_a_milking.png" alt="ChatGPT - eight maids a-milking" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/09_nine_ladies_dancing.png" data-lightbox="chatgpt-9" data-title="ChatGPT - nine ladies dancing">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/09_nine_ladies_dancing.png" alt="ChatGPT - nine ladies dancing" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/10_ten_lords_a_leaping.png" data-lightbox="chatgpt-10" data-title="ChatGPT - ten lords a-leaping">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/10_ten_lords_a_leaping.png" alt="ChatGPT - ten lords a-leaping" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/11_eleven_pipers_piping.png" data-lightbox="chatgpt-11" data-title="ChatGPT - eleven pipers piping">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/11_eleven_pipers_piping.png" alt="ChatGPT - eleven pipers piping" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/12_twelve_drummers_drumming.png" data-lightbox="chatgpt-12" data-title="ChatGPT - twelve drummers drumming">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-chatgpt/12_twelve_drummers_drumming.png" alt="ChatGPT - twelve drummers drumming" loading="lazy">
</a>
</p>

## Muse

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/01-partridge-in-a-pear-tree.webp" data-lightbox="muse-1" data-title="Muse - partridge in a pear tree">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/01-partridge-in-a-pear-tree.webp" alt="Muse - partridge in a pear tree" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/02-two-turtle-doves.webp" data-lightbox="muse-2" data-title="Muse - two turtle doves">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/02-two-turtle-doves.webp" alt="Muse - two turtle doves" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/03-three-french-hens.webp" data-lightbox="muse-3" data-title="Muse - three French hens">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/03-three-french-hens.webp" alt="Muse - three French hens" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/04-four-calling-birds.webp" data-lightbox="muse-4" data-title="Muse - four calling birds">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/04-four-calling-birds.webp" alt="Muse - four calling birds" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/05-five-golden-rings.webp" data-lightbox="muse-5" data-title="Muse - five golden rings">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/05-five-golden-rings.webp" alt="Muse - five golden rings" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/06-six-geese-a-laying.webp" data-lightbox="muse-6" data-title="Muse - six geese a-laying">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/06-six-geese-a-laying.webp" alt="Muse - six geese a-laying" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/07-seven-swans-a-swimming.webp" data-lightbox="muse-7" data-title="Muse - seven swans a-swimming">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/07-seven-swans-a-swimming.webp" alt="Muse - seven swans a-swimming" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/08-eight-maids-a-milking.webp" data-lightbox="muse-8" data-title="Muse - eight maids a-milking">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/08-eight-maids-a-milking.webp" alt="Muse - eight maids a-milking" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/09-nine-ladies-dancing.webp" data-lightbox="muse-9" data-title="Muse - nine ladies dancing">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/09-nine-ladies-dancing.webp" alt="Muse - nine ladies dancing" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/10-ten-lords-a-leaping.webp" data-lightbox="muse-10" data-title="Muse - ten lords a-leaping">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/10-ten-lords-a-leaping.webp" alt="Muse - ten lords a-leaping" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/11-eleven-pipers-piping.webp" data-lightbox="muse-11" data-title="Muse - eleven pipers piping">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/11-eleven-pipers-piping.webp" alt="Muse - eleven pipers piping" loading="lazy">
</a>
</p>

<p>
<a href="https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/12-twelve-drummers-drumming.webp" data-lightbox="muse-12" data-title="Muse - twelve drummers drumming">
<img src="https://res.cloudinary.com/raymondcamden/image/fetch/c_limit,w_650/https://static.raymondcamden.com/images/2026/12/12-days-of-christmas-muse/12-twelve-drummers-drumming.webp" alt="Muse - twelve drummers drumming" loading="lazy">
</a>
</p>

