---
layout: page
title: New Shows on Streaming
description: New shows on streaming services.
body_class: page-template
permalink: /shows.html
---

Here are the latest streaming releases on Netflix, Hulu, Disney+, Peacock, Paramount, Amazon Prime, HBO, and Apple. This list only contains new *movie* releases, not TV shows. Data provided by the [Movie of the Night](https://www.movieofthenight.com/) API.


<div class="films" id="films">
    
</div>

<style>
.films {
	display: grid;
	grid-template-columns: 33% 33% 33%;
}

.film {
	border-style:solid;
	border-width:thin;
	padding: 10px; 
}
</style>

<script>
function formatDate(unixTimestamp) {
    const date = new Date(unixTimestamp * 1000);
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

document.addEventListener('DOMContentLoaded', init, false);

async function init() {
    const $films = document.querySelector('#films');
    let filmsReq = await fetch('/api/streaming-movies');
    let films = (await filmsReq.json()).slice(0,50);
    let filmHTML = '';
    for(let film of films) {
        filmHTML += `
        <div class="film">
        <a href="${film.streaming.link}" target="_blank" rel="noopener"><img src="${film.images.verticalPoster.w240}" alt="Poster for ${film.title}"></a>
        <a href="${film.streaming.link}" target="_blank" rel="noopener">${film.title}</a><br/>
        Streaming via ${film.streaming.name} on ${formatDate(film.timestamp)}.
        </div>
        `;
    }
    $films.innerHTML = filmHTML;
    console.log(films);
}
</script>