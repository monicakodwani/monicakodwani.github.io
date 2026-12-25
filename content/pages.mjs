/* The words and layout of every page. After an edit, run: node tools/build.mjs
   Publications come from publications.json. */
import { readFileSync } from 'node:fs';
const ALL_PUBS=JSON.parse(readFileSync(new URL('./publications.json',import.meta.url),'utf8')).map(p=>({...p,venue:p.shown||p.venueFull+(p.issuePages?', '+p.issuePages:'')}));
const a=(u,t)=>`<a href="${u}">${t}</a>`;
const PLATFORM='https://github.com/gwusec/GenAI-Auditing', OBS='https://privlabels.gwusec.seas.gwu.edu/';
const EMAIL=a('mailto:monicakodwani@gwu.edu','monicakodwani@gwu.edu');
export const PAGES={home:'Monica Kodwani',research:'Research',publications:'Publications',cv:'CV'};
const NAV=[['Research','projects.html'],['Publications','publications.html'],['Software','index.html#software'],['CV','cv.html']];
const PROFILES=[['Email','mailto:monicakodwani@gwu.edu'],['Google Scholar','https://scholar.google.com/citations?user=w50aZXIAAAAJ'],['GitHub','https://github.com/monicakodwani'],['LinkedIn','https://www.linkedin.com/in/monicakodwani/'],['ORCID','https://orcid.org/0009-0006-5766-0968']];
const P=(...x)=>x.map(t=>`<p>${t}</p>`).join('');
const S=(h,b,id='')=>`<section${id?` id="${id}"`:''}><h2>${h}</h2>${b}</section>`;
const links=l=>`<p class="links">${l.map(([t,u])=>a(u,t)).join('')}</p>`;
const bold=w=>w.replace('Monica Kodwani','<b>Monica Kodwani</b>');

function home(){
 const pick=['facct-2026-probing-bias-trustworthiness','popets-2026-privacy-label-updates','nist-2026-aria-evaluation-manual'];
 const short={[pick[0]]:'FAccT 2026',[pick[1]]:'PoPETs 2026',[pick[2]]:'NIST AI 200-3, 2026'};
 const pubs=`<ul class="pubs">${pick.map(id=>{const p=ALL_PUBS.find(p=>p.id===id);return `<li>${a(p.links[0].url,p.title)}<span>${bold(p.authors)}. <i>${short[id]}</i>.</span></li>`}).join('')}</ul>`;
 return `<div class="intro">${P(
 `Hi, I'm Monica. I'm a usable security and privacy researcher and a PhD candidate in Computer Science at ${a('https://www.gwu.edu/','George Washington University')}, where I work with ${a('https://adamaviv.com/','Adam J. Aviv')} in the ${a('https://gwusec.seas.gwu.edu/','Usable Security and Privacy Lab')}.`,
 "I study what people expect from the technology they use, and how much of their own security and privacy we can reasonably leave up to them. Lately I've been looking at generative AI: what people tell it, and how they decide when to trust what comes back. I'm also a research engineer, and I build much of the software my studies run on.",
 "I'm looking for full-time research and research engineering roles, in academia or industry.")}</div>`
 +S('Research',P("Right now I'm studying how people look back on their own ChatGPT histories, and how employees at NIST use generative AI at work. I've also studied how people test chatbots for problems, and how well app privacy labels hold up."))
 +S('Selected publications',pubs+P(`You can read more about my ${a('projects.html','research')} or browse my ${a('publications.html','publications')}.`))
 +S('Software',P(`I built a ${a(PLATFORM,'platform for auditing generative AI systems')}. People chat with a model, highlight anything that looks wrong and explain why. It grew out of our 254-person study, and it's open source so other researchers can set up their own.`,`With others in my lab, I also built the ${a(OBS,'Privacy Label Observatory')}, which tracks how app privacy labels change over time.`),'software')
 +S('Contact',P(`If you're hiring, or have a question about any of this, write to me at ${EMAIL}.`))
 +S('Elsewhere','<img class="cats" src="assets/images/cats.png" alt="">'+P(`Occasionally, I get curious about something entirely unrelated to my work and end up spending an unreasonable amount of time on it. The things without deadlines live at ${a('https://atpause.org/','PAUSE')}.`));
}
function research(){
 const u=id=>ALL_PUBS.find(p=>p.id===id).links[0].url;
 return S('Looking back at ChatGPT histories',P("People talk to chatbots one conversation at a time, but the company keeps all of it. I'm building a dashboard that lets people go back through their own ChatGPT history, to see what they notice and whether it changes how they feel about their privacy. The pilot is done, and the main study is next."),'interaction-history-reflection')
 +S('Generative AI at work',P("With researchers at NIST, I'm looking at when employees there use generative AI, when they avoid it, and how they check what it gives them. We've finished 38 interviews and are analyzing them now."),'employee-ai-adoption-governance')
 +S('How people evaluate AI for their jobs',P("For my dissertation, I'm also planning interviews with people who evaluate AI systems as part of their work. I want to know whose opinions they include, and what they do when people disagree."),'practitioner-ai-evaluation')
 +S('Finding problems in chatbots',P("We asked 254 people to look for problematic or unfair answers from a chatbot. They often didn't find the problems they expected, and on the whole they trusted it more afterwards. Two related papers look at how safe people think chatbots are, and at how researchers measure things like trust.")+links([['FAccT 2026',u('facct-2026-probing-bias-trustworthiness')],['SOUPS 2025',u('soups-2025-safety-perceptions')],['ConPro 2025',u('conpro-2025-scale-1-to-5')]]),'how-people-audit')
 +S('The auditing platform',P("I built the software for that study, and I'm now turning it into an open-source platform that other researchers can set up for their own. It handles the surveys, the chat, the highlighting and the data export.")+links([['Project page','https://monicakodwani.com/genai-auditing-gwoscon/'],['Online demo','https://chatbot-audit.onrender.com'],['GitHub',PLATFORM]]),'auditing-infrastructure')
 +S('App privacy labels',P("Apple asks developers to say what data their apps collect. We tracked those labels across 1.6 million apps, compared them with privacy policies, and asked developers why they rarely update them. Some didn't know what the third-party code in their apps collects, and often it wasn't clear whose job the label was.")+links([['PoPETs 2026',u('popets-2026-privacy-label-updates')],['PETS 2024',u('pets-2024-honesty-best-policy')],['arXiv 2022',u('arxiv-longitudinal-privacy-labels')],['Observatory',OBS]]),'privacy-label-ecosystem');
}
function publications(){
 const years=[...new Set(ALL_PUBS.map(p=>p.year))];
 return years.map(y=>S(y,`<ul class="pubs">${ALL_PUBS.filter(p=>p.year===y).map(p=>`<li id="${p.id}">${a(p.links[0].url,p.title)}<span>${bold(p.authors)}. <i>${p.venue}</i>.${p.links.slice(1).map(l=>' '+a(l.url,l.label)+'.').join('')}</span></li>`).join('')}</ul>`)).join('');
}
function cv(){
 const rows=l=>`<dl>${l.map(([d,t,x])=>`<div><dt>${d}</dt><dd>${t}${x?`<span>${x}</span>`:''}</dd></div>`).join('')}</dl>`;
 return P(`The full version is ${a('docs/resume.pdf','a three-page PDF')}. This is the short one.`)
 +S('Education',rows([['2023–now','PhD, Computer Science','George Washington University, advised by Adam J. Aviv'],['2022–2023','MS, Cybersecurity in Computer Science','George Washington University'],['2016–2020','BTech, Computer Communication Engineering','Manipal University Jaipur']]))
 +S('Experience',rows([['2023–now','Research assistant','George Washington University'],['2022–2024','Grader, computer security course','George Washington University'],['2022','IT support','George Washington University'],['2020','Security analysis intern','National Critical Information Infrastructure Protection Centre, India']]))
 +S('Methods and tools',rows([['Research','Online experiments, surveys, interviews, psychometrics'],['Languages','Python, Java, JavaScript, C/C++, C#, Bash'],['Web','React, Next.js, D3.js'],['Data','PostgreSQL, Elasticsearch, AWS, Docker'],['ML','PyTorch, TensorFlow, Hugging Face, scikit-learn']]));
}
export const FILES={home:'index.html',research:'projects.html',publications:'publications.html',cv:'cv.html'};
const BODY={home,research,publications,cv};
export function render(page){
 const it=l=>l.map(([t,u])=>`<span><i>[&nbsp;</i>${u===FILES[page]?`<b aria-current="page">${t}</b>`:a(u,t)}<i>&nbsp;]</i></span>`).join(' ');
 const name=page==='home'?'<h1 class="name">Monica Kodwani</h1>':`<p class="name">${a('index.html','Monica Kodwani')}</p>`;
 return `<div class="page ${page}">${page==='home'?name:''}<header>${page==='home'?'':name}<img class="photo" src="assets/images/profile/portrait.jpg" width="640" height="640" alt="Monica Kodwani"><nav aria-label="Main"><div>${it(NAV)}</div><div>${it(PROFILES)}</div></nav></header><main id="main">${page==='home'?'':`<h1>${PAGES[page]}</h1>`}${BODY[page]()}<footer>Last updated December 2026</footer></main></div>`.replace(/'/g,'’');
}
