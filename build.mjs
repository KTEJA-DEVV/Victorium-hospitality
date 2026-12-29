// Zero-dependency static site generator. Run: npm run build  ->  dist/
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import cfg from './site.config.mjs';

const OUT = 'dist';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(`${OUT}/assets`, { recursive: true });
fs.cpSync('public', OUT, { recursive: true });

// Fingerprint assets so they can be cached forever.
const asset = (file) => {
  const buf = fs.readFileSync(`src/${file}`);
  const h = crypto.createHash('md5').update(buf).digest('hex').slice(0, 8);
  const ext = path.extname(file), name = `${path.basename(file, ext)}.${h}${ext}`;
  fs.writeFileSync(`${OUT}/assets/${name}`, buf);
  return `/assets/${name}`;
};
const CSS = asset('styles.css'), JS = asset('main.js');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const nav = [['/', 'Home'], ['/services/', 'Services'], ['/franchise/', 'Franchise'], ['/about/', 'About'], ['/contact/', 'Contact']];

// Image slot: gradient fallback shows if the photo file is missing. Add files to public/images/.
const q = (u, w) => `https://images.unsplash.com/${u}?auto=format&fit=crop&q=70&w=${w}`;
const img = (name, alt, w = 1200, h = 800, eager = false) => {
  const local = `/images/${name}.${cfg.imageExt}`, id = cfg.remoteImages[name];
  const src = id ? q(id, w) : local;
  const fb = id ? ` onerror="this.onerror=null;this.src='${local}'"` : ` onerror="this.remove()"`;
  return `<img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" referrerpolicy="no-referrer"${fb}>`;
};
const brandImg = (b) => {
  const src = b.image.startsWith('/') ? b.image : q(b.image, 1200);
  return `<div class="media"><img src="${src}" alt="${esc(b.name + ' ' + b.type.toLowerCase())}" width="1200" height="800" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='/images/restaurant.${cfg.imageExt}'"></div>`;
};
const media = (name, alt) => `<div class="media">${img(name, alt)}</div>`;

const services = [
  ['staffing', 'Hospitality Staffing', 'staffing', 'Reliable people, ready for service.',
    'Temporary, seasonal and permanent staff for hotels, restaurants, events and venues.',
    ['Front desk, concierge and guest services', 'Servers, bartenders, hosts and banquet teams', 'Kitchen staff, from prep to line cooks', 'Housekeeping and facilities teams', 'Event and seasonal surge staffing'],
    'We screen for experience and attitude, brief each person on your standards, and replace no-shows quickly.'],
  ['operations', 'Hotel & Operations Management', 'operations', 'Calm, consistent operations behind every stay.',
    'Day-to-day management and operational support for independent hotels and hospitality properties.',
    ['Operational audits and standard operating procedures', 'Guest experience and review management', 'Cost control, purchasing and vendor management', 'Team training and performance routines', 'Interim management during transitions'],
    'The aim is a property that runs well whether or not the owner is on site.'],
  ['restaurant', 'Restaurant Support', 'restaurant', 'Keep the dining room full and the kitchen steady.',
    'Practical support for restaurants and food service operators at any stage.',
    ['Opening support and pre-launch training', 'Menu costing and kitchen workflow', 'Front-of-house service standards', 'Staffing and scheduling systems', 'Short-term cover for key roles'],
    'We work alongside your team rather than handing over a report and leaving.'],
  ['cleaning', 'Cleaning & Housekeeping', 'housekeeping', 'Spotless rooms, every turnover.',
    'Housekeeping and professional cleaning programs sized to your property and schedule.',
    ['Daily room turnover and public-area cleaning', 'Deep cleaning and seasonal programs', 'Laundry and linen coordination', 'Inspection checklists and quality sign-off', 'Post-event and pre-opening cleans'],
    'Clear checklists and supervisor inspections keep standards consistent.'],
  ['franchise', 'Franchise Opportunity', 'franchise-service', 'Own a business built on proven hospitality systems.',
    'Join the Victorium Hospitality network with training, systems and ongoing support.',
    ['Established brand standards and playbooks', 'Onboarding and operator training', 'Ongoing field support', 'Defined territories', 'Clear, upfront conversation about investment'],
    'See the Franchise page for how the model works and how to start.'],
];

const serviceOptions = ['Staffing', 'Hotel / Operations', 'Restaurant Support', 'Cleaning / Housekeeping', 'Franchise Opportunity', 'Something else'];

const layout = ({ path: p, title, desc, body, ld }) => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<script>document.documentElement.className='js'</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${cfg.url}${p}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${cfg.name}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${cfg.url}${p}">${cfg.ogImage ? `<meta property="og:image" content="${cfg.url}${cfg.ogImage}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f1b2d">
${Object.keys(cfg.remoteImages).length ? '<link rel="preconnect" href="https://images.unsplash.com" crossorigin>' : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${CSS}">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"><div class="wrap bar">
<a class="logo" href="/" aria-label="${cfg.name} home">Victorium <b>Hospitality</b></a>
<button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main"><ul>
${nav.map(([h, l]) => `<li><a href="${h}"${h === p ? ' aria-current="page"' : ''}>${l}</a></li>`).join('')}
<li><a class="btn sm" href="/contact/">Request a quote</a></li></ul></nav>
</div></header>
<main id="main">${body}</main>
<footer class="site"><div class="wrap">
<div class="cols">
<div><h2>${cfg.name}</h2><p>Staffing, operations and franchise opportunities for the hospitality industry.</p></div>
<div><h2>Company</h2><ul><li><a href="/about/">About</a></li><li><a href="/franchise/">Franchise</a></li><li><a href="/contact/">Contact</a></li></ul></div>
<div><h2>Services</h2><ul>${services.map(s => `<li><a href="/services/#${s[0]}">${s[1]}</a></li>`).join('')}</ul></div>
<div><h2>Get in touch</h2><p><a href="mailto:${cfg.email}">${cfg.email}</a></p>${cfg.phone ? `<p><a href="tel:${cfg.phone.replace(/\s/g, '')}">${cfg.phone}</a></p>` : ''}${cfg.address ? `<p>${cfg.address}</p>` : ''}<p><a href="/contact/">Send an inquiry</a></p></div>
</div>
<p class="legal">&copy; ${new Date().getFullYear()} ${cfg.name}. All rights reserved.</p>
</div></footer>
<script src="${JS}" defer></script>
</body></html>`;

const ctaBlock = (title, text, service) => `<section class="s dark cta"><div class="wrap"><div class="head"><h2>${title}</h2><p>${text}</p></div>
<div class="actions"><a class="btn" href="/contact/${service ? `?service=${encodeURIComponent(service)}` : ''}">Send an inquiry</a></div>
<p class="note" style="color:#aaa393;margin-top:16px">${cfg.responseTime} No phone call required.</p></div></section>`;

const pages = [];

// ---------- HOME ----------
pages.push({
  path: '/', title: 'Victorium Hospitality | Hospitality Staffing, Operations & Franchise',
  desc: 'Victorium Hospitality provides hospitality staffing, hotel and restaurant operations support, housekeeping and franchise opportunities. Send an inquiry online.',
  ld: { '@context': 'https://schema.org', '@type': 'Organization', name: cfg.name, url: cfg.url, email: cfg.email, logo: `${cfg.url}/favicon.svg`, brand: cfg.brands.map(b => ({ '@type': 'Brand', name: b.name, url: b.url })) },
  body: `
<section class="hero">${img('hero', 'Elegant hotel lobby with warm lighting', 1920, 1080, true)}
<div class="wrap"><p class="eyebrow">Victorium Hospitality</p>
<h1>Hospitality, run with care.</h1>
<p class="lead">Staffing, operations support and franchise opportunities for hotels, restaurants and venues that want consistent, guest-ready service.</p>
<div class="actions"><a class="btn" href="/contact/">Request a quote</a><a class="btn ghost" href="/franchise/">Explore franchising</a></div></div></section>

<section class="s"><div class="wrap"><div class="head"><p class="eyebrow">What we do</p><h2>Services built around your property</h2>
<p>One partner for the people, processes and standards behind a great guest experience.</p></div>
<div class="grid g3">${services.map(s => `<article class="card">${media(s[2], s[1] + ' service')}<div class="body"><h3>${s[1]}</h3><p>${s[4]}</p><a class="more" href="/services/#${s[0]}">Learn more<span class="sr" style="position:absolute;left:-9999px"> about ${s[1]}</span> &rarr;</a></div></article>`).join('')}</div></div></section>

<section class="s alt"><div class="wrap split"><div><p class="eyebrow">Our approach</p><h2>Standards first. Then people. Then systems.</h2>
<p>Great hospitality is repeatable. We start with what a good guest experience looks like at your property, put the right people in place, and give them clear routines to follow.</p>
<ul class="ticks"><li>Clear standards your team can follow</li><li>Screened, briefed and supported people</li><li>One point of contact, answered by email</li></ul>
<a class="btn dark" href="/about/">About Victorium</a></div>${media('approach', 'Hospitality team preparing a dining room')}</div></section>

<section class="s"><div class="wrap split rev"><div><p class="eyebrow">Franchise</p><h2>Build your own hospitality business</h2>
<p>Victorium Hospitality franchises three brands: ${cfg.brands.map(b => b.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}. Each comes with a defined brand, training and field support. If you want to own a business rather than start from scratch, start with a conversation.</p>
<a class="btn" href="/franchise/">See the franchise model</a></div>${media('franchise', 'Franchise owner welcoming guests')}</div></section>

${ctaBlock('Tell us what you need', 'Share a few details and we will come back with next steps and a quote.')}`
});

// ---------- SERVICES ----------
pages.push({
  path: '/services/', title: 'Hospitality Services | Staffing, Operations, Cleaning | Victorium',
  desc: 'Hospitality staffing, hotel operations, restaurant support, housekeeping and franchise opportunities from Victorium Hospitality. Request a quote online.',
  body: `
<section class="hero sub"><div class="wrap"><p class="eyebrow">Services</p><h1>Hospitality services that keep properties running well</h1>
<p class="lead">Choose one service or combine several. Every engagement starts with a short written inquiry, not a sales call.</p></div></section>
<div class="wrap">${services.map((s, i) => `
<section class="svc split ${i % 2 ? 'rev' : ''}" id="${s[0]}"><div><h2>${s[1]}</h2><p><strong>${s[3]}</strong> ${s[4]}</p>
<ul class="ticks">${s[5].map(x => `<li>${x}</li>`).join('')}</ul><p>${s[6]}</p>
<a class="btn" href="/contact/?service=${encodeURIComponent(serviceOptions[i])}">Ask about ${s[1].toLowerCase()}</a></div>${media(s[2], s[1])}</section>`).join('')}</div>
${ctaBlock('Not sure which service fits?', 'Describe your situation in a few lines and we will recommend where to start.')}`
});

// ---------- FRANCHISE ----------
pages.push({
  path: '/franchise/', title: 'Hospitality Franchise Opportunity | Victorium Hospitality',
  desc: 'Franchise M3 Mayukha Mughal Mandi, Panther The Restro or Brewzeen café with Victorium Hospitality. Training, brand standards and ongoing support. Enquire online.',
  body: `
<section class="hero">${img('franchise-hero', 'Hospitality franchise owner at a hotel front desk', 1920, 1080, true)}<div class="wrap"><p class="eyebrow">Franchise</p><h1>Own a hospitality business with proven support</h1>
<p class="lead">Join the Victorium Hospitality network and operate under a clear brand, with training and guidance from day one.</p>
<div class="actions"><a class="btn" href="/contact/?service=Franchise%20Opportunity">Request franchise information</a><a class="btn ghost" href="#brands">View our brands</a></div></div></section>

<section class="s alt" id="brands"><div class="wrap"><div class="head"><p class="eyebrow">Our brands</p><h2>Franchise brands under Victorium Hospitality</h2>
<p>Choose the format that suits your market and experience. Each brand comes with Victorium's training, standards and ongoing support.</p></div>
<div class="grid g3">${cfg.brands.map(b => `<article class="card">${brandImg(b)}<div class="body">${b.logo ? `<img class="brand-logo" src="${esc(b.logo)}" alt="${esc(b.name)} logo" width="160" height="64" loading="lazy" decoding="async" onerror="this.remove()">` : ''}<p class="eyebrow" style="margin-bottom:6px">${esc(b.type)}</p><h3>${esc(b.name)}</h3><p>${esc(b.text)}</p>
<p><a href="${esc(b.url)}" target="_blank" rel="noopener">Visit ${esc(b.name)} website<span style="position:absolute;left:-9999px"> (opens in a new tab)</span> &#8599;</a></p>
<a class="btn sm" style="margin-top:auto;align-self:flex-start" href="/contact/?service=Franchise%20Opportunity&amp;brand=${encodeURIComponent(b.name)}">Enquire about this franchise</a></div></article>`).join('')}</div></div></section>

<section class="s"><div class="wrap"><div class="head"><p class="eyebrow">The model</p><h2>What you get as a franchise partner</h2></div>
<div class="grid g3">
<div class="card"><div class="body"><h3>Brand &amp; standards</h3><p>A defined brand identity and operating playbooks, so your business is recognizable and consistent.</p></div></div>
<div class="card"><div class="body"><h3>Training</h3><p>Onboarding for you and your team covering operations, service standards and day-to-day management.</p></div></div>
<div class="card"><div class="body"><h3>Ongoing support</h3><p>A named contact for questions, plus guidance on staffing, quality control and growth.</p></div></div></div></div></section>

<section class="s alt"><div class="wrap split"><div><p class="eyebrow">Who it suits</p><h2>A good fit if you</h2>
<ul class="ticks"><li>Have hospitality, management or business experience, or the drive to learn</li><li>Want to run a local business with a system behind it</li><li>Are prepared to be hands-on, especially early on</li><li>Have capital available for the initial investment</li></ul>
<p class="note">Investment levels, fees and territory availability are shared directly with qualified applicants.</p></div>${media('franchise', 'Franchise partners meeting with the team')}</div></section>

<section class="s" id="how"><div class="wrap"><div class="head"><p class="eyebrow">How it works</p><h2>From first inquiry to opening</h2></div>
<ol class="steps"><li><h3>Inquire</h3><p>Send the short form. Tell us your area and background.</p></li><li><h3>Review</h3><p>We share franchise information and answer your questions by email.</p></li><li><h3>Meet</h3><p>A conversation on fit, territory and investment, at a time that suits you.</p></li><li><h3>Launch</h3><p>Training, setup and opening support.</p></li></ol></div></section>

${ctaBlock('Ready to learn more?', 'Send an inquiry and we will email franchise information and next steps.', 'Franchise Opportunity')}`
});

// ---------- ABOUT ----------
pages.push({
  path: '/about/', title: 'About Victorium Hospitality | Our Approach & Values',
  desc: 'Learn about Victorium Hospitality, our approach to staffing, operations and franchising, and the values behind how we work with hospitality businesses.',
  body: `
<section class="hero sub"><div class="wrap"><p class="eyebrow">About</p><h1>About Victorium Hospitality</h1>
<p class="lead">We help hospitality businesses deliver service guests remember, and help new operators build businesses of their own.</p></div></section>
<section class="s"><div class="wrap split"><div><h2>Who we are</h2>
<!-- PLACEHOLDER COPY: replace with Victorium's real story, founding year and leadership. -->
<p>Victorium Hospitality supports hotels, restaurants and venues with people, operations and cleaning services, and offers a franchise path for entrepreneurs.</p>
<p>Our work rests on a simple idea: guests notice consistency. We help owners build it through clear standards, capable teams and dependable follow-through.</p>
<a class="btn dark" href="/services/">View services</a></div>${media('about', 'Hospitality team in a hotel dining room')}</div></section>
<section class="s alt"><div class="wrap"><div class="head"><p class="eyebrow">Values</p><h2>How we work</h2></div>
<div class="grid g3">
<div class="card"><div class="body"><h3>Reliability</h3><p>We do what we say, on the day we said it.</p></div></div>
<div class="card"><div class="body"><h3>Respect</h3><p>For guests, for the people doing the work, and for your brand.</p></div></div>
<div class="card"><div class="body"><h3>Clarity</h3><p>Plain scope, plain pricing and plain communication, mostly in writing so nothing is lost.</p></div></div></div></div></section>
${ctaBlock('Work with us', 'Whether you need a team, a standard or a franchise, start with a short message.')}`
});

// ---------- CONTACT ----------
const action = cfg.formEndpointOverride || cfg.formEndpoint(cfg.email);
pages.push({
  path: '/contact/', title: 'Contact Victorium Hospitality | Request a Quote or Franchise Info',
  desc: 'Send an inquiry to Victorium Hospitality about staffing, operations, restaurant support, housekeeping or franchising. Online form, no phone call needed.',
  body: `
<section class="hero sub"><div class="wrap"><p class="eyebrow">Contact</p><h1>Tell us what you need</h1>
<p class="lead">Fill in the form and we will reply by email. ${cfg.responseTime}</p></div></section>
<section class="s"><div class="wrap contact-grid">
<form id="inquiry" class="contact" method="post" action="${action}">
<input type="hidden" name="_subject" value="New website inquiry"><input type="hidden" name="_captcha" value="false"><input type="hidden" name="_template" value="table">
<div class="hp" aria-hidden="true"><label>Leave empty<input name="_honey" tabindex="-1" autocomplete="off"></label></div>
<div class="row"><div><label for="name">Name</label><input id="name" name="name" required autocomplete="name"></div>
<div><label for="phone">Phone <span class="note">(optional)</span></label><input id="phone" name="phone" type="tel" autocomplete="tel"></div></div>
<div><label for="email">Email</label><input id="email" name="email" type="email" required autocomplete="email"></div>
<div><label for="service">Service type</label><select id="service" name="service" required>${serviceOptions.map(o => `<option>${o}</option>`).join('')}</select></div>
<div><label for="message">Message</label><textarea id="message" name="message" required placeholder="Location, what you need, and timing."></textarea></div>
<button class="btn" type="submit">Send inquiry</button>
<div id="status" class="status" role="status" aria-live="polite"></div>
<noscript><p class="note">JavaScript is off. Submitting will open a confirmation page from our form provider.</p></noscript>
</form>
<aside><h2>Prefer email?</h2><p>Write to <a href="mailto:${cfg.email}">${cfg.email}</a>.</p>
${cfg.phone ? `<p>Phone: <a href="tel:${cfg.phone.replace(/\s/g, '')}">${cfg.phone}</a> (optional)</p>` : ''}${cfg.address ? `<p>${cfg.address}</p>` : ''}
<h3>What happens next</h3><ul class="ticks"><li>We read your message and reply by email</li><li>We ask follow-up questions if needed</li><li>You receive a quote or franchise information</li></ul>
<p class="note">Looking for franchise details first? See the <a href="/franchise/">Franchise page</a>.</p></aside>
</div></section>`
});

for (const pg of pages) {
  const dir = pg.path === '/' ? OUT : `${OUT}${pg.path}`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/index.html`, layout(pg));
}
fs.writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `<url><loc>${cfg.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${cfg.url}/sitemap.xml\n`);
fs.writeFileSync(`${OUT}/404.html`, layout({ path: '/404.html', title: 'Page not found | Victorium Hospitality', desc: 'Page not found.', body: `<section class="s"><div class="wrap"><h1>Page not found</h1><p><a href="/">Return home</a> or <a href="/contact/">contact us</a>.</p></div></section>` }));
console.log(`Built ${pages.length} pages -> ${OUT}/`);
