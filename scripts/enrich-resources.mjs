import fs from 'node:fs';
const file='selections-expanded.json';
const resources=JSON.parse(fs.readFileSync(file,'utf8'));
const source=resources.find(r=>r.videoId==='dtVhv92iAjc');
const segments=[
 ['QNT-01','QNT-01-01',103,'Natural numbers, followed by whole numbers and zero'],
 ['QNT-01','QNT-01-02',243,'Integers'],
 ['QNT-01','QNT-01-05',358,'Even and odd numbers'],
 ['QNT-01','QNT-01-06',428,'Composite and prime numbers'],
 ['QNT-01','QNT-01-09',574,'Rational numbers introduction only'],
 ['QNT-02','QNT-02-01',596,'Addition and subtraction'],
 ['QNT-02','QNT-02-02',736,'Multiplication problems'],
 ['QNT-02','QNT-02-03',859,'Division problems'],
 ['QNT-02','QNT-02-04',1008,'BODMAS and worked examples'],
 ['QNT-04','QNT-04-01',1518,'Mixed fractions'],
 ['QNT-04','QNT-04-03',1640,'Fraction addition and subtraction; multiplication and division follow'],
 ['QNT-03','QNT-03-03',2027,'LCM and HCF'],
 ['QNT-09','QNT-09-01',2420,'Simple interest'],
 ['QNT-09','QNT-09-02',2556,'Compound interest'],
 ['QNT-13','QNT-13-05',2953,'Factorization'],
 ['QNT-04','QNT-04-04',3065,'Decimal operations'],
 ['QNT-06','QNT-06-01',3497,'Calculating percentages'],
 ['QNT-08','QNT-08-03',3933,'Calculating discounts'],
 ['QNT-15','QNT-15-01',4384,'Squares and rectangles; introductory geometry']
];
for(const chapter of new Set(segments.map(x=>x[0]))){let r=resources.find(r=>r.videoId===source.videoId&&r.chapter===chapter);if(!r){r={...source,chapter};resources.push(r);}r.topicSegments=segments.filter(x=>x[0]===chapter).map(([,topicId,start,label])=>({topicId,start,label,evidence:'Timestamps published in the video description; playback not checked'}));r.why='A Hindi foundation lesson with published timestamps. Topic links jump to the matching section. Section content and playback still need review.';r.coverage='Selected introductory sections; see topic timestamps';}
const james=resources.find(r=>r.videoId==='SceDmiBEESI');
james.topicSegments=[{topicId:'ENG-01-05',start:0,label:'Parts of speech and word order',evidence:'Published description and transcript; exact topic mapping must be checked'}];
// Do not assign an uncertain English topic ID: this resource stays chapter-level.
delete james.topicSegments;
const bodmas=resources.find(r=>r.videoId==='70cAYYCJBuQ');bodmas.topicSegments=[{topicId:'QNT-02-04',start:0,label:'BODMAS with worked examples',evidence:'Published title, description and chapters'}];
fs.writeFileSync(file,JSON.stringify(resources,null,2)+'\n');
console.log(`Added ${segments.length+1} topic timestamp placements from published descriptions.`);
