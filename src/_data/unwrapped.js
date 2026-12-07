/*
Builds the stats for the "Unwrapped" page (src/unwrapped.liquid).
Everything is calculated at build time from the markdown files for the year,
so the page stays accurate as new posts are added.
*/
import fs from 'fs';
import path from 'path';
import fm from 'front-matter';

const YEAR = 2026;
const WPM = 238;
const NOVEL_WORDS = 90000;

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

const STOP = new Set(`a about above after again against all also am an and any are aren't as at be because been before being below between both but by can can't cannot could couldn't did didn't do does doesn't doing don't down during each few for from further get got had hadn't has hasn't have haven't having he he'd he'll he's her here here's hers herself him himself his how how's i i'd i'll i'm i've if in into is isn't it it's its itself just let's like me more most mustn't my myself no nor not now of off on once only or other ought our ours ourselves out over own really same shan't she she'd she'll she's should shouldn't so some such than that that's the their theirs them themselves then there there's these they they'd they'll they're they've this those through to too under until up us use used using very was wasn't we we'd we'll we're we've were weren't what what's when when's where where's which while who who's whom why why's will with won't would wouldn't you you'd you'll you're you've your yours yourself yourselves one two first new make way want go going thing things bit even well know think see much many something need here's back around take also lot pretty been still yes since every look let may might right last time sure via going ok okay else per etc rather within without another made though thanks below above next instead able shown basically find found give run ran says say said actually done quite gets works work`.split(/\s+/));

function walk(dir, out = []) {
	if (!fs.existsSync(dir)) return out;
	for (const f of fs.readdirSync(dir)) {
		const p = path.join(dir, f);
		if (fs.statSync(p).isDirectory()) walk(p, out);
		else if (p.endsWith('.md')) out.push(p);
	}
	return out;
}

const count = (str, re) => (str.match(re) || []).length;

function prose(body) {
	return body
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/\{%[\s\S]*?%\}/g, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/https?:\/\/\S+/g, ' ')
		.replace(/`[^`]*`/g, ' ')
		.replace(/[#>*_~|]/g, ' ');
}

function cleanUrl(permalink) {
	if (!permalink) return '/';
	return permalink.replace(/\.html$/, '');
}

function sortCounts(obj, n) {
	return Object.entries(obj)
		.sort((a, b) => b[1] - a[1])
		.slice(0, n)
		.map(([name, value]) => ({ name, value }));
}

export default function () {
	const files = walk(path.join(process.cwd(), 'src', 'posts', String(YEAR)));

	const posts = files.map(file => {
		const { attributes: a, body } = fm(fs.readFileSync(file, 'utf8'));
		const ds = String(a.date instanceof Date ? a.date.toISOString() : a.date);
		const [y, m, d] = ds.slice(0, 10).split('-').map(Number);
		const text = prose(body);
		const words = text.split(/\s+/).filter(w => /[a-z0-9]/i.test(w));
		const codeBlocks = [...body.matchAll(/```(\w*)[^\n]*\n([\s\S]*?)```/g)];
		return {
			title: a.title,
			url: cleanUrl(a.permalink),
			tags: (a.tags || []).map(t => String(t).toLowerCase()),
			categories: (a.categories || []).map(c => String(c).toLowerCase()),
			y, m, d,
			time: Date.UTC(y, m - 1, d),
			dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay(),
			words,
			wordCount: words.length,
			codeBlocks,
			codeLines: codeBlocks.reduce((s, b) => s + b[2].split('\n').filter(l => l.trim()).length, 0),
			images: count(body, /<img\b|!\[[^\]]*\]\(/g),
			links: count(body, /\]\(https?:/g) + count(body, /<a\s[^>]*href=["']https?:/g),
			bangs: count(text, /!/g),
			questions: count(text, /\?/g),
			body
		};
	}).filter(p => p.y === YEAR).sort((a, b) => a.time - b.time);

	if (!posts.length) return { year: YEAR, total: 0 };

	const total = posts.length;
	const totalWords = posts.reduce((s, p) => s + p.wordCount, 0);
	const codeBlocks = posts.reduce((s, p) => s + p.codeBlocks.length, 0);
	const codeLines = posts.reduce((s, p) => s + p.codeLines, 0);
	const images = posts.reduce((s, p) => s + p.images, 0);
	const links = posts.reduce((s, p) => s + p.links, 0);
	const bangs = posts.reduce((s, p) => s + p.bangs, 0);
	const questions = posts.reduce((s, p) => s + p.questions, 0);

	// Months & days
	const monthCounts = MONTHS.map((name, i) => ({ name, value: posts.filter(p => p.m === i + 1).length }));
	const maxMonth = Math.max(...monthCounts.map(m => m.value));
	monthCounts.forEach(m => m.pct = Math.round((m.value / maxMonth) * 100));
	const lastMonth = posts[posts.length - 1].m;
	const now = new Date();
	if (now.getUTCFullYear() === YEAR && now.getUTCMonth() + 1 === lastMonth) monthCounts[lastMonth - 1].partial = true;
	const completedMonths = monthCounts.slice(0, lastMonth);
	const busiestMonth = [...completedMonths].sort((a, b) => b.value - a.value)[0];
	// Quietest month among fully elapsed ones (ignore the month in progress)
	const elapsed = completedMonths.slice(0, Math.max(1, lastMonth - 1));
	const quietestMonth = [...elapsed].sort((a, b) => a.value - b.value)[0];

	const dowCounts = DAYS.map((name, i) => ({ name, short: name.slice(0, 3), value: posts.filter(p => p.dow === i).length }));
	const maxDow = Math.max(...dowCounts.map(d => d.value));
	dowCounts.forEach(d => d.pct = Math.round((d.value / maxDow) * 100));
	const topDay = [...dowCounts].sort((a, b) => b.value - a.value)[0];
	const weekendPosts = dowCounts[0].value + dowCounts[6].value;

	// Gaps & streaks
	const DAY = 86400000;
	let longestGap = { days: 0 };
	let shortestGap = Infinity;
	for (let i = 1; i < posts.length; i++) {
		const days = Math.round((posts[i].time - posts[i - 1].time) / DAY);
		if (days > longestGap.days) longestGap = { days, from: posts[i - 1], to: posts[i] };
		if (days < shortestGap) shortestGap = days;
	}
	let streak = 1, bestStreak = 1, streakEnd = posts[0];
	for (let i = 1; i < posts.length; i++) {
		const days = Math.round((posts[i].time - posts[i - 1].time) / DAY);
		if (days === 1) streak++;
		else if (days > 1) streak = 1;
		if (streak > bestStreak) { bestStreak = streak; streakEnd = posts[i]; }
	}
	let bestWeek = { value: 0 };
	for (let i = 0; i < posts.length; i++) {
		const n = posts.filter(p => p.time >= posts[i].time && p.time < posts[i].time + 7 * DAY).length;
		if (n > bestWeek.value) bestWeek = { value: n, start: posts[i] };
	}
	const daySpan = Math.round((posts[posts.length - 1].time - Date.UTC(YEAR, 0, 1)) / DAY) + 1;

	// Tags, categories
	const tagCounts = {};
	posts.forEach(p => p.tags.forEach(t => { if (t !== 'links4you') tagCounts[t] = (tagCounts[t] || 0) + 1; }));
	const topTags = sortCounts(tagCounts, 5);
	const catCounts = {};
	posts.forEach(p => p.categories.forEach(c => catCounts[c] = (catCounts[c] || 0) + 1));
	const topCategories = sortCounts(catCounts, 4).map(c => ({ ...c, pct: Math.round(c.value / total * 100) }));

	// Code languages
	const langAlias = { ts: 'typescript', js: 'javascript', sh: 'bash', '': 'mystery' };
	const langCounts = {};
	posts.forEach(p => p.codeBlocks.forEach(b => {
		let l = (b[1] || '').toLowerCase();
		if (/^\d+$/.test(l)) l = '';
		l = langAlias[l] ?? l;
		if (l === 'mystery' || l === 'text') return;
		langCounts[l] = (langCounts[l] || 0) + 1;
	}));
	const topLangs = sortCounts(langCounts, 5);
	const langTotal = Object.values(langCounts).reduce((s, v) => s + v, 0) || 1;
	topLangs.forEach(l => l.pct = Math.round(l.value / langTotal * 100));

	// Top words
	const wordCounts = {};
	posts.forEach(p => p.words.forEach(raw => {
		const w = raw.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '').replace(/'s$/, '');
		if (w.length < 3 || STOP.has(w) || /^\d+$/.test(w)) return;
		wordCounts[w] = (wordCounts[w] || 0) + 1;
	}));
	const topWords = sortCounts(wordCounts, 10);

	// Curated mentions
	const allProse = posts.map(p => p.words.join(' ')).join(' ');
	const mentions = [
		{ name: 'AI', emoji: '🤖', value: count(allProse, /\bAI\b/g) },
		{ name: 'Astro', emoji: '🚀', value: count(allProse, /\bastro\b/gi) },
		{ name: 'Cursor', emoji: '🖱️', value: count(allProse, /\bcursor\b/gi) },
		{ name: 'Gemini', emoji: '♊', value: count(allProse, /\bgemini\b/gi) },
		{ name: 'Cats', emoji: '🐈', value: count(allProse, /\bcats?\b/gi) },
		{ name: 'Val Town', emoji: '🏙️', value: count(allProse, /\bval\s?town\b/gi) },
		{ name: 'Kids', emoji: '🧒', value: count(allProse, /\bkids?\b/gi) },
		{ name: '"Simple"', emoji: '✨', value: count(allProse, /\bsimple\b/gi) }
	].filter(m => m.value > 0).sort((a, b) => b.value - a.value);

	// Posts of note
	const byWords = [...posts].sort((a, b) => b.wordCount - a.wordCount);
	const nonLinks = byWords.filter(p => !p.tags.includes('links4you'));
	const longest = byWords[0];
	const shortest = nonLinks[nonLinks.length - 1] || byWords[byWords.length - 1];
	const mostCode = [...posts].sort((a, b) => b.codeLines - a.codeLines)[0];
	const mostImages = [...posts].sort((a, b) => b.images - a.images)[0];
	const mostBangs = [...posts].sort((a, b) => b.bangs - a.bangs)[0];

	const linkPosts = posts.filter(p => p.tags.includes('links4you'));
	const linkPostLinks = linkPosts.reduce((s, p) => s + p.links, 0);

	const aiPosts = posts.filter(p => p.tags.includes('generative ai')).length;

	// Plot twist: job hunt -> new role
	const hunt = posts.find(p => /hire me|next role/i.test(p.title));
	const hired = posts.find(p => /new role/i.test(p.title));
	const plotTwist = hunt && hired && hired.time > hunt.time ? {
		hunt: { title: hunt.title, url: hunt.url, date: `${MONTHS[hunt.m - 1]} ${hunt.d}` },
		hired: { title: hired.title, url: hired.url, date: `${MONTHS[hired.m - 1]} ${hired.d}` },
		days: Math.round((hired.time - hunt.time) / DAY),
		postsBetween: posts.filter(p => p.time > hunt.time && p.time < hired.time).length
	} : null;

	// Blogging persona, based on the top tag
	const personas = {
		'javascript': { name: 'The Script Whisperer', blurb: 'You speak fluent JavaScript and dream in callbacks.' },
		'generative ai': { name: 'The Prompt Wrangler', blurb: 'You poke LLMs with sticks so the rest of us don\'t have to.' },
		'astro': { name: 'The Astronaut', blurb: 'Islands, collections, and content as far as the eye can see.' },
		'python': { name: 'The Snake Charmer', blurb: 'Indentation is your love language.' }
	};
	const topTag = topTags[0]?.name;
	const persona = personas[topTag] || { name: 'The Tinkerer', blurb: 'If it has an API, you have already built a demo with it.' };

	const slim = p => p && ({ title: p.title, url: p.url, date: `${MONTHS[p.m - 1]} ${p.d}`, words: p.wordCount, codeLines: p.codeLines, images: p.images, bangs: p.bangs });

	return {
		year: YEAR,
		total,
		totalWords,
		avgWords: Math.round(totalWords / total),
		readingMinutes: Math.round(totalWords / WPM),
		readingHours: (totalWords / WPM / 60).toFixed(1),
		novels: (totalWords / NOVEL_WORDS).toFixed(1),
		codeBlocks,
		codeLines,
		images,
		links,
		bangs,
		questions,
		postsPerWeek: (total / (daySpan / 7)).toFixed(1),
		daysPerPost: (daySpan / total).toFixed(1),
		months: monthCounts,
		busiestMonth,
		busiestMonths: completedMonths.filter(m => m.value === busiestMonth.value).map(m => m.name),
		quietestMonth,
		days: dowCounts,
		topDay,
		topDays: dowCounts.filter(d => d.value === topDay.value).map(d => d.name),
		weekendPosts,
		weekendPct: Math.round(weekendPosts / total * 100),
		longestGap: { days: longestGap.days, from: slim(longestGap.from), to: slim(longestGap.to) },
		bestStreak,
		streakEnd: slim(streakEnd),
		bestWeek: { value: bestWeek.value, start: slim(bestWeek.start) },
		topTags,
		topCategories,
		topLangs,
		topWords,
		mentions,
		longest: slim(longest),
		shortest: slim(shortest),
		mostCode: slim(mostCode),
		mostImages: slim(mostImages),
		mostBangs: slim(mostBangs),
		linkPosts: linkPosts.length,
		linkPostLinks,
		aiPosts,
		aiPct: Math.round(aiPosts / total * 100),
		first: slim(posts[0]),
		latest: slim(posts[posts.length - 1]),
		plotTwist,
		persona
	};
}
