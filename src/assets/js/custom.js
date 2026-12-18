let searchInput;

document.addEventListener('DOMContentLoaded', () => {

    searchInput = document.querySelector('#search');
    let searchButton = document.querySelector('.search-box button');

    if (searchInput && searchButton) {
        // Handle search button click
        searchButton.addEventListener('click', function () {
            performSearch();
        });

        // Handle Enter key in search input
        searchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

    }

    if (window.location.pathname.indexOf('/2') === 0) {
        doSubscriptionForm();
        //doRecommendations();
    }

    let moonPhaseSpan = document.querySelector('#moonPhase');
    if (!moonPhaseSpan) return;

    let currentPhase = getCurrentMoonPhase();
    /*
    M is new moon
    Q is waxing crescent 
    T is first quarter 
    V is waxing gibbeous 
    Z is full moon
    E is wamomg crescent 
    G is last quarter 
    J is waninf crescent 

    if (phase < 5.53699) return 'Waxing Crescent';
    if (phase < 9.22831) return 'First Quarter';
    if (phase < 12.91964) return 'Waxing Gibbous';
    if (phase < 16.61097) return 'Full Moon';
    if (phase < 20.30230) return 'Waning Gibbous';
    if (phase < 23.99363) return 'Last Quarter';
    if (phase < 27.68496) return 'Waning Crescent';
   
    */
    let letter = 'M';
    if (currentPhase == 'Waxing Crescent') letter = 'Q';
    if (currentPhase == 'First Quarter') letter = 'T';
    if (currentPhase == 'Waxing Gibbous') letter = 'V';
    if (currentPhase == 'Full Moon') letter = 'Z';
    if (currentPhase == 'Waning Gibbous') letter = 'E';
    if (currentPhase == 'Last Quarter') letter = 'G';
    if (currentPhase == 'Waning Crescent') letter = 'J';

    moonPhaseSpan.setAttribute('role', 'img');
    moonPhaseSpan.setAttribute('aria-label', `Current lunar phase: ${currentPhase}`);
    moonPhaseSpan.title = `Current lunar phase: ${currentPhase}`;
    moonPhaseSpan.textContent = letter;

});

function performSearch() {
    const query = searchInput.value.trim();
    if (query) {
        const target = `/search/?search=${encodeURIComponent(query)}`;
        if (typeof window.__siteNavigate === 'function') {
            window.__siteNavigate(target);
        } else {
            window.location.href = target;
        }
    }
}

if ('serviceWorker' in navigator) {
    // Use the window load event to keep the page load performant
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js');
    });
}

function doSubscriptionForm() {
    const SUBSCRIBE_API = '/api/newsletter-signup?email=';
    const subEmail = document.querySelector('#subEmail');
    const subButton = document.querySelector('#subButton');
    const subStatus = document.querySelector('#subStatus');

    subButton.addEventListener('click', () => {
        const email = subEmail.value;
        if (!email) return;
        console.log('add ' + email);
        subButton.disabled = true;
        subStatus.innerHTML = 'Attempting to subscribe you...';
        fetch(SUBSCRIBE_API + email)
            .then(res => {
                return res.json()
            })
            .then(res => {
                if (res.creation_date) {
                    subStatus.innerHTML = 'You have been subscribed!';
                } else {
                    subStatus.innerHTML = `There was an error: ${res.detail}`;
                }
                subButton.disabled = false;
            })
            .catch(e => {
                console.log('error result', e);
            });

    });
}

async function doRecommendations() {

    //let url = window.location.pathname.slice(0,-1);
    let url = window.location.pathname;
    /*
    In order to stay under Algolia's free tier limits, going to limit
    recommendations to items in 202*
    */
    if (url.indexOf('202') === -1) return;
    if (url.slice(-1) === '/') url = url.slice(0, -1);
    let recommendationReq = await fetch('/api/get-recommendations?path=' + encodeURIComponent(url));
    let recommendations = await recommendationReq.json();

    console.log(`${recommendations.length} recommendations found`);

    if (recommendations.length === 0) return;

    let formatter = new Intl.DateTimeFormat('en-us', {
        dateStyle: 'long'
    });

    let reco = `
		<div class="author-box">
			<div class="author-info">
				<h3>Related Content</h3>
        <ul>
  `;

    recommendations.forEach(r => {
        reco += `
      <li><a href="${r.url}">${r.title} (${formatter.format(new Date(r.date))})</a></li>
    `;
    });

    reco += `
      </ul>
    </div>
  </div>`;

    document.querySelector('div.author-box').insertAdjacentHTML('afterend', reco);
}

/**
 * Calculates the current phase of the moon.
 * @returns {string} The current moon phase (e.g., 'New Moon', 'Waxing Crescent', 'Full Moon').
 */
function getCurrentMoonPhase() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1; // Month is 0-indexed
    const day = now.getDate();

    // Calculate the Julian date for the current date
    let jd = 367 * year - Math.floor((7 * (year + Math.floor((month + 9) / 12))) / 4) + Math.floor((275 * month) / 9) + day + 1721013.5;

    // Days since new moon (Jan 6, 2000)
    // This is an approximate value, for a precise calculation you'd need more orbital mechanics
    const daysSinceNewMoon = jd - 2451549.5; // Julian date of Jan 6, 2000 New Moon

    // Synodic month (average period of the moon's phases)
    const synodicMonth = 29.53058867;

    // Calculate the phase as a fraction of the synodic month
    let phase = daysSinceNewMoon % synodicMonth;
    if (phase < 0) {
        phase += synodicMonth;
    }

    // Determine the moon phase based on the fraction
    if (phase < 1.84566) return 'New Moon';
    if (phase < 5.53699) return 'Waxing Crescent';
    if (phase < 9.22831) return 'First Quarter';
    if (phase < 12.91964) return 'Waxing Gibbous';
    if (phase < 16.61097) return 'Full Moon';
    if (phase < 20.30230) return 'Waning Gibbous';
    if (phase < 23.99363) return 'Last Quarter';
    if (phase < 27.68496) return 'Waning Crescent';
    return 'New Moon'; // Should loop back to new moon
}

(() => {
    const ALGOLIA_APP_ID = '0FJBPN4K5D';
    const ALGOLIA_SEARCH_KEY = '8f741f50b983176875b65e252402b140';
    const ALGOLIA_INDEX = 'raymondcamden';
    const SUBSCRIBE_API = '/api/newsletter-signup?email=';
    const SITE_HOSTS = new Set(['www.raymondcamden.com', 'raymondcamden.com']);

    let siteIndexPromise = null;

    function textResult(data) {
        const text = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
        return { content: [{ type: 'text', text }] };
    }

    function normalizeSitePath(rawUrl) {
        if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
            throw new Error('A non-empty path or site URL is required.');
        }

        const parsed = new URL(rawUrl.trim(), window.location.origin);
        const isCurrentOrigin = parsed.origin === window.location.origin;
        const isProdSite = SITE_HOSTS.has(parsed.hostname.toLowerCase());

        if (!isCurrentOrigin && !isProdSite) {
            throw new Error(`Refusing to navigate outside this site: ${rawUrl}`);
        }

        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            throw new Error(`Unsupported URL protocol: ${parsed.protocol}`);
        }

        return `${parsed.pathname}${parsed.search}${parsed.hash}`;
    }

    function navigateSite(rawUrl) {
        const targetPath = normalizeSitePath(rawUrl);
        if (typeof window.__siteNavigate === 'function') {
            return window.__siteNavigate(targetPath);
        }
        window.location.assign(targetPath);
        return targetPath;
    }

    async function loadSiteIndex() {
        if (!siteIndexPromise) {
            siteIndexPromise = fetch('/site-index.json').then(async (res) => {
                if (!res.ok) {
                    siteIndexPromise = null;
                    throw new Error(`Failed to load /site-index.json (${res.status})`);
                }
                return res.json();
            });
        }
        return siteIndexPromise;
    }

    function stripHtml(value) {
        if (typeof value !== 'string') return '';
        const parser = new DOMParser();
        const doc = parser.parseFromString(value, 'text/html');
        return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function registerSiteTools() {
        if (!document.modelContext || typeof document.modelContext.registerTool !== 'function') {
            return;
        }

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

        // 2. Navigate to a page on the site
        document.modelContext.registerTool({
            name: 'site.navigate',
            description:
                'Navigate the visitor\'s browser to a page on Raymond Camden\'s site. Accepts relative paths like "/", "/about/", "/speaking/", "/now/", "/subscribe/", "/categories/", "/search/?search=cats", or any blog post URL returned by posts.search or posts.getRecent.',
            inputSchema: {
                type: 'object',
                properties: {
                    path: {
                        type: 'string',
                        description: 'Relative path or site URL to open (e.g. "/about/", "/categories/javascript/", or a post URL).',
                    },
                },
                required: ['path'],
            },
            annotations: {
                readOnlyHint: false,
                idempotentHint: true,
            },
            async execute({ path }) {
                const targetPath = navigateSite(path);
                return textResult({
                    navigated: true,
                    url: targetPath,
                });
            },
        });

        // 3. List all real blog categories
        document.modelContext.registerTool({
            name: 'posts.listCategories',
            description:
                'List all blog post categories on the site along with post counts and category page URLs.',
            inputSchema: {
                type: 'object',
                properties: {},
            },
            annotations: {
                readOnlyHint: true,
                idempotentHint: true,
            },
            async execute() {
                const index = await loadSiteIndex();
                return textResult({
                    totalCategories: index.categories.length,
                    categories: index.categories,
                });
            },
        });

        // 4. Get recent blog posts (optionally filtered by category)
        document.modelContext.registerTool({
            name: 'posts.getRecent',
            description:
                'Get the most recent blog posts published on the site, optionally filtered by category slug. Returns title, relative URL, date, categories, tags, and excerpt.',
            inputSchema: {
                type: 'object',
                properties: {
                    limit: {
                        type: 'integer',
                        minimum: 1,
                        maximum: 25,
                        description: 'Number of recent posts to return (default 5, max 25).',
                    },
                    category: {
                        type: 'string',
                        description: 'Optional category name or slug to filter recent posts by (case-insensitive).',
                    },
                },
            },
            annotations: {
                readOnlyHint: true,
                idempotentHint: true,
            },
            async execute({ limit = 5, category } = {}) {
                const index = await loadSiteIndex();
                const max = Math.min(Math.max(Number(limit) || 5, 1), 25);
                let posts = index.recentPosts || [];

                if (typeof category === 'string' && category.trim()) {
                    const normalize = (value) => value.trim().toLowerCase().replace(/[-\s]+/g, ' ');
                    const needle = normalize(category);
                    posts = posts.filter((post) =>
                        (post.categories || []).some((cat) => normalize(cat) === needle)
                    );
                }

                return textResult({
                    count: Math.min(posts.length, max),
                    posts: posts.slice(0, max),
                });
            },
        });

        // 5. Subscribe an email address to the blog newsletter (confirm first!)
        document.modelContext.registerTool({
            name: 'newsletter.subscribe',
            description:
                'Subscribe a visitor\'s email address to Raymond Camden\'s daily blog newsletter. Always confirm the email address with the visitor before calling.',
            inputSchema: {
                type: 'object',
                properties: {
                    email: {
                        type: 'string',
                        format: 'email',
                        description: 'The visitor\'s email address to subscribe.',
                    },
                },
                required: ['email'],
            },
            annotations: {
                readOnlyHint: false,
                destructiveHint: true,
            },
            async execute({ email }) {
                const cleaned = typeof email === 'string' ? email.trim() : '';
                if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
                    return textResult({ subscribed: false, error: 'Please provide a valid email address.' });
                }

                const statusEl = document.querySelector('#subStatus') || document.querySelector('#statusP');
                const emailInput = document.querySelector('#subEmail') || document.querySelector('#emailField');
                if (emailInput) emailInput.value = cleaned;
                if (statusEl) statusEl.textContent = 'Attempting to subscribe you...';

                const response = await fetch(`${SUBSCRIBE_API}${encodeURIComponent(cleaned)}`);
                if (response.status === 404) {
                    const msg = 'Newsletter signup endpoint is unavailable in static-only dev mode (run with Netlify Dev to test /api/newsletter-signup).';
                    if (statusEl) statusEl.textContent = msg;
                    return textResult({ subscribed: false, error: msg });
                }

                const result = await response.json();
                if (result.creation_date) {
                    if (statusEl) statusEl.textContent = 'You have been subscribed!';
                    return textResult({ subscribed: true, email: cleaned, message: 'Subscribed to the newsletter.' });
                }

                const detail = result.detail || 'Subscription request was not accepted.';
                if (statusEl) statusEl.textContent = `There was an error: ${detail}`;
                return textResult({ subscribed: false, email: cleaned, error: detail });
            },
        });
    }

    registerSiteTools();
})();