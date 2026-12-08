---
layout: post
title: "Supporting Zip Files in Eleventy"
date: "2026-12-08T18:00:00"
categories: ["jamstack"]
tags: ["eleventy"]
banner_image: /images/banners/zipper.jpg
permalink: /2026/12/08/supporting-zip-files-in-eleventy
description: Supporting zip files in your Eleventy site
---

As I go through my list of blog ideas in my (soon to pass) Microsoft To Do app, I came across this line item from *way* back in June of 2022: "Add support for .zip to Eleventy". With things being incredibly slow this week, I thought it would be a good time to tackle that idea and take it off the list. Before getting into any code, it's important to understand what exactly I'm talking about here.

Eleventy is incredibly flexible and configurable. By default, zip files aren't recognized by the tool and will be ignored, but if you simply want to copy them out to your build so they're accessible, it's as trivial as:

```js
eleventyConfig.addPassthroughCopy({
    'src/zips': 'zips'
});
```

This would live in your `eleventy.config.js` file and would copy all files in `src/zips` to a `zips` folder in your output. But what if wanted to do a bit more that? We could also provide data access to our zips. 

Given the [`addDataExtension`](https://www.11ty.dev/docs/data-custom/) API, you can instruct Eleventy on how to handle custom file extensions in your data directory. This supports any kind of file - text or binary based. In my case, I want to take zip files and transform them into objects containing the file name, file size, and a list of zip contents that also includes a name and size value (and for the heck of it, whether or not a zip entry is a file or directory). I added [`node-stream-zip`](https://www.npmjs.com/package/node-stream-zip) to my project and added support like so:

```js
eleventyConfig.addDataExtension('zip', {
    parser: async (file) => {
    let zip = new StreamZip.async({ file });
    let list = Object.values(await zip.entries()).map(z => {
        return {
            name: z.name, 
            size: z.size, 
            isDirectory: z.isDirectory
        }  
    });

    await zip.close();
    let { size } = await stat(file);
        return {
            list,
            file: path.basename(file), 
            size: prettyBytes(size)
        };
    },

    // Using `read: false` changes the parser argument to
    // a file path instead of file contents.
    read: false,
});
```

As an aside, the `prettyBytes` call there comes from the [pretty-bytes](https://www.npmjs.com/package/pretty-bytes) NPM package. It turns raw byte counts into a more human readable forms.

Alright, so given this, and a few zips I dragged into my data folder, I whipped up a web page designed as if it came directly from 1995 and did not pass Go:

```html
<style>
li {
    padding-bottom: 0.25rem;
}
</style>

<h2>Zip Archive</h2>

<ul>
{% raw %}
{% for zip in zips %}
    {% comment %}
    As zips is an object, we can iterate over it and use zip[0] for the key, 
    zip[1] as the value. 
    {% endcomment %}
    <li><a href="/zips/{{zip[1].file}}">{{ zip[1].file }}</a> ({{ zip[1].size}} bytes)
        <ul>
            {% for file in zip[1].list %}
                <li>{{ file.name }}</li>
            {% endfor %}
        </ul>

    </li>
{% endfor %}{% endraw %}
</ul>
```

The only real oddity here (and the comment explains this) is that since the values in the data object are key/value pairs, the actual value is in the second array index of the loop iterator. You can see that's the main thing I use inside the loop. 

The end result is demonstrated below:

<p>
<img src="https://static.raymondcamden.com/images/2026/12/zip1.jpg" loading="lazy" alt="Sample output" class="imgborder imgcenter">
</p>

The link works because my config includes the `addPassthroughCopy` bit I shared above. Basic, and ugly, but it works. Drop new zips into your data directory, rebuild your site, and your index and listings will update as well. 

Before I go on, you can grab this demo yourself here: <https://github.com/cfjedimaster/eleventy-demos/tree/master/zip_support>

Ok, so as simple as that was, I thought I'd make it a little bit nicer. Given that we've got data access to our zips, we can use this in pagination as well. So for example, this template takes each zip, outputs it to a unique page with a (slightly nicer) layout of the contents:

```html
{% raw %}---
pagination:
    data: zips
    size: 1
    alias: zip
permalink: "galleries/{{ zip | slugify }}/"
---

<style>
table {
    border-collapse: collapse;
}

table td {
    border: 1px solid #ccc;
    padding: 0.25rem 0.5rem;
}
</style>

<h2>{{zips[zip].file}}</h2>

<p>
    Size of zip: {{ zips[zip].size }}. / 
    <a href="/zips/{{zips[zip].file}}">Download</a>
</p>

<h3>Contents</h3>
<table>
    <thead>
        <tr>
            <td>Name</td>
            <td>Size</td>
            <td>Directory</td>
        </tr>
    </thead>
    <tbody>
        {% for file in zips[zip].list %}
            <tr>
                <td>{{ file.name }}</td>
                <td>{{ file.size }}</td>
                <td>{{ file.isDirectory }}</td>
            </tr>
        {% endfor %}
    </tbody>
</table>{% endraw %}
```

This will generate one file under `/galleries` using a slug of the filename as a subdirectory under that. It lists out the size of the zip, provides a download, and prints out the contents in a table:

<p>
<img src="https://static.raymondcamden.com/images/2026/12/zip2.jpg" loading="lazy" alt="Sample output (nicer, kinda)" class="imgborder imgcenter">
</p>

This version is up here: <https://github.com/cfjedimaster/eleventy-demos/tree/master/zip_support_2>

## More Examples

These examples were focused on *reading* zips and including the information in your site, but you can also go the other way. Back in 2022 I posted about generating a zip in your build: [Generating Zips in an Eleventy Site
](https://www.raymondcamden.com/2022/07/23/generating-zips-in-an-eleventy-site). I could also have provided previews and such for the information in the zips, which would be useful for images mostly. For that you would want to possibly cache those previews (or thumbnails) so you aren't constantly regenerating it. As always, if you're doing something like that already with Eleventy, let me know in a comment below - I'd love to see it.

