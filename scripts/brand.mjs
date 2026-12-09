import fs from 'node:fs';
const replacements=[
 ['web/index.html','<title>A–Z | Your preparation, one place.</title>','<meta name="author" content="Pithani Raghavendra"><title>Raghavendra’s GovPrep A–Z</title>'],
 ['web/app.js','<strong>Gov Jobs</strong><small>LEARN. PRACTISE. GROW.</small>','<strong>GovPrep A–Z</strong><small>BY RAGHAVENDRA</small>'],
 ['web/app.js','<strong>Your learning space</strong>','<strong>Raghavendra’s space</strong>'],
 ['web/app.js','YOUR PREPARATION, ONE PLACE','RAGHAVENDRA’S PREPARATION SPACE'],
 ['web/app.js','Independent study space · Study routes','Built by Pithani Raghavendra · Study routes'],
 ['web/app.js','A–Z Gov Jobs | ${document.querySelector','Raghavendra’s GovPrep A–Z | ${document.querySelector']
];
for(const [file,from,to]of replacements){let content=fs.readFileSync(file,'utf8');if(content.includes(to))continue;if(!content.includes(from))throw Error('Brand target missing in '+file);fs.writeFileSync(file,content.replace(from,to));}
console.log('Applied Raghavendra’s site branding.');
