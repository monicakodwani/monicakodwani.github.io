/* Writes the site's HTML pages from content/. Plain Node, no dependencies.
   Run from the repository root: node tools/build.mjs */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { PAGES, FILES, render } from '../content/pages.mjs';

const SITE='https://monicakodwani.com/';
const v=createHash('sha256').update(readFileSync('assets/css/site.css')).digest('hex').slice(0,8);
const ABOUT={
 home:'Monica Kodwani is a usable security and privacy researcher, research engineer and PhD candidate at George Washington University.',
 research:'Research by Monica Kodwani on generative AI, privacy and app privacy labels.',
 publications:'Papers and reports by Monica Kodwani.',
 cv:'Education, experience and full CV of Monica Kodwani.'
};
const person={'@context':'https://schema.org','@type':'Person',name:'Monica Kodwani',jobTitle:'PhD candidate in Computer Science',affiliation:{'@type':'CollegeOrUniversity',name:'George Washington University'},url:SITE,sameAs:['https://github.com/monicakodwani','https://www.linkedin.com/in/monicakodwani/','https://scholar.google.com/citations?user=w50aZXIAAAAJ','https://orcid.org/0009-0006-5766-0968']};
for(const page of Object.keys(PAGES)){
 const title=page==='home'?'Monica Kodwani':`${PAGES[page]} | Monica Kodwani`, url=SITE+(page==='home'?'':FILES[page]);
 writeFileSync(FILES[page],`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${ABOUT[page]}">
<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="${page==='home'?'profile':'website'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${ABOUT[page]}">
<meta property="og:image" content="${SITE}assets/images/og/card.png">
<meta property="og:image:alt" content="Monica Kodwani, usable security and privacy researcher">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/images/icons/monogram.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/css/site.css?v=${v}">
${page==='home'?`<script type="application/ld+json">${JSON.stringify(person)}</script>\n`:''}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${render(page)}
<script data-goatcounter="https://monicakodwani.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</body>
</html>
`);
}
writeFileSync('404.html',`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found | Monica Kodwani</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/assets/images/icons/monogram.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/css/site.css?v=${v}">
</head>
<body>
<div class="page" style="display:block"><h1>Page not found</h1><p>The link may be old. Try the <a href="/">home page</a>.</p></div>
</body>
</html>
`);
console.log('built',Object.values(FILES).join(', '),'and 404.html');
