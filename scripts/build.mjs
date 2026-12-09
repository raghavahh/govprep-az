import fs from 'node:fs';
import path from 'node:path';
import {buildPwa} from './pwa-build.mjs';
const curriculum=JSON.parse(fs.readFileSync('gov-jobs-az-lifetime-v2.json','utf8'));
const candidates=JSON.parse(fs.readFileSync('research-candidates.json','utf8'));
const selections=JSON.parse(fs.readFileSync('selections-expanded.json','utf8'));
const lessons=JSON.parse(fs.readFileSync('lessons.json','utf8'));
const resources=selections.map(s=>{const c=candidates.find(c=>c.videoId===s.videoId&&c.chapter===s.chapter);if(!c&&!s.title)throw Error('Missing source '+s.videoId);return {...c,...s,channel:(s.channel||c?.channel||'').split(' (')[0],checkedAt:'2026-12-09',reviewStatus:'metadata_reviewed',playbackVerified:false};});
const data={...curriculum,resources,lessons,buildDate:'2026-12-09',resourcePolicy:'Selected by title and available description. Full playback and every topic coverage have not been reviewed.'};
fs.mkdirSync('web',{recursive:true});
fs.writeFileSync('web/data.js','window.AZ_DATA='+JSON.stringify(data).replace(/</g,'\\u003c')+';');
const html=fs.readFileSync('web/index.html','utf8');
// GitHub Pages publishes main/(root). Keep all assets relative so the
// project site works under /govprep-az/ without a custom domain.
const githubIndex=html.replace('href="icon.svg"','href="web/icon.svg"').replace('href="icons/apple-touch-icon.png"','href="web/icons/apple-touch-icon.png"').replace('href="style.css"','href="web/style.css"').replace('src="data.js"','src="web/data.js"').replace('src="app.js"','src="web/app.js"');
fs.writeFileSync('index.html',githubIndex);
fs.writeFileSync('.nojekyll','');
const css=fs.readFileSync('web/style.css','utf8');
const core=fs.readFileSync('web/core.js','utf8').replace(/export /g,'');
const strip=source=>source.replace(/^import [^\n]+\n/gm,'').replace(/export /g,'');
const app=strip(fs.readFileSync('web/app.js','utf8'));
const modules=['learning.js','pwa.js','academy.js'].map(file=>strip(fs.readFileSync(path.join('web',file),'utf8'))).join('\n');
const standalone=html.replace('<link rel="icon" href="icon.svg" type="image/svg+xml">','').replace('<link rel="manifest" href="manifest.webmanifest">','').replace('<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">','').replace('<link rel="stylesheet" href="style.css">',`<style>${css}</style>`).replace('<script defer src="data.js"></script><script type="module" src="app.js"></script>',`<script>${fs.readFileSync('web/data.js','utf8')}</script><script type="module">${core}\n${modules}\n${app}</script>`);
fs.writeFileSync('GOV_JOBS_AZ.html',standalone);
const revision=buildPwa();
fs.mkdirSync('dist',{recursive:true});
fs.cpSync('web','dist',{recursive:true});
console.log(`PWA revision: ${revision}`);
console.log(`Built ${curriculum.counts.topics} curriculum entries and ${resources.length} selected resource placements. No external dependencies.`);
