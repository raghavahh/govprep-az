// Runs the real application scripts against a small DOM adapter. This checks
// render-time exceptions and generated markup; it does not claim browser/layout QA.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
function harness(hash='#dashboard',saved=null){
 const elements=new Map(),events={};
 class Element{
  constructor(id){this.id=id;this._html='';this.value='';this.open=false;this.textContent='';this.dataset={};this.classList={add(){},remove(){},toggle(){}};}
  set innerHTML(text){this._html=text;for(const m of text.matchAll(/<(input|select|textarea|div|dialog|form|main)[^>]*\bid="([^"]+)"[^>]*>/g)){const el=new Element(m[2]);if(m[1]==='input')el.value=(m[0].match(/value="([^"]*)"/)||[])[1]||'';if(m[1]==='select'){const rest=text.slice(m.index+m[0].length).split('</select>')[0],options=[...rest.matchAll(/<option([^>]*)>([^<]*)<\/option>/g)],selected=options.find(o=>/selected/.test(o[1]))||options[0];el.value=selected?(selected[1].match(/value="([^"]*)"/)||[])[1]??selected[2]:'';}elements.set(m[2],el);}}
  get innerHTML(){return this._html;}showModal(){this.open=true;}close(){this.open=false;}addEventListener(type,fn){events[this.id+':'+type]=fn;}scrollIntoView(){}click(){}focus(){}setAttribute(){}
 }
 for(const id of ['app','lesson-dialog','toast'])elements.set(id,new Element(id));
 const values=new Map(saved?[['govjobs-az-progress-v1',JSON.stringify(saved)]]:[]);
 const window={addEventListener(type,fn){events['window:'+type]=fn;},scrollTo(){}};
 const document={getElementById:id=>elements.get(id)||null,querySelector:selector=>selector==='h1'?{textContent:(elements.get('app').innerHTML.match(/<h1>(.*?)<\/h1>/)||[])[1]}:null,addEventListener:(type,fn)=>events[type]=fn,createElement:id=>new Element(id)};
 const ctx=vm.createContext({window,document,location:{hash},localStorage:{getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v)},setTimeout:()=>0,clearTimeout(){},URL,URLSearchParams,Intl,Date,Map,Set,Number,console,Blob,FormData});
 vm.runInContext(fs.readFileSync('web/data.js','utf8'),ctx);
 const core=fs.readFileSync('web/core.js','utf8').replace(/export /g,'');
 const app=fs.readFileSync('web/app.js','utf8').replace(/^import [^\n]+\n/,'');
 vm.runInContext(core+'\n'+app,ctx);
 return {ctx,events,elements,values,html:()=>elements.get('app').innerHTML,run:code=>vm.runInContext(code,ctx)};
}
test('all nine screens render without script errors',()=>{for(const [route,text]of [['dashboard','Small steps. Bigger possibilities.'],['curriculum','Learn something. Build everything.'],['pathways','Find your preparation path.'],['resources','Your video library.'],['practice','The practice room.'],['revision','Make it stick.'],['notes','Your learning notebook.'],['coverage','Content you can inspect.'],['settings','Set your own pace.']]){const h=harness('#'+route);assert(h.html().includes(text),route);assert(h.html().includes('id="main"'),route);}});
test('all curriculum entries render and filters update the result panel',()=>{const h=harness('#curriculum');const el=h.elements.get('curriculum-results');assert.equal((el.innerHTML.match(/class="topic-row"/g)||[]).length,1618);h.elements.get('topic-query').value='zzzzz_no_result';h.run('updateCurriculum()');assert(el.innerHTML.includes('No topics found'));h.elements.get('topic-query').value='';h.elements.get('subject-filter').value='QNT';h.run('updateCurriculum()');assert.equal((el.innerHTML.match(/class="topic-row"/g)||[]).length,207);});
test('exam routes and every selected video placement render',()=>{const exams=harness('#pathways');assert.equal((exams.elements.get('exam-results').innerHTML.match(/class="exam-card"/g)||[]).length,37);const videos=harness('#resources');assert.equal((videos.elements.get('resource-results').innerHTML.match(/class="video-card"/g)||[]).length,131);});
test('topic dialog saves real progress and uses the correct timestamp',()=>{const h=harness();h.run("openLesson('QNT-02-04')");const html=h.elements.get('lesson-dialog').innerHTML;assert(html.includes('lesson-heading'));assert(html.includes('dtVhv92iAjc&amp;t=1008s'));assert(html.includes('data-start="1008"'));assert(html.includes('How to use BODMAS'));assert(h.elements.get('lesson-dialog').open);const s=JSON.parse(h.values.get('govjobs-az-progress-v1'));assert(s.topics['QNT-02-04'].started);assert.equal(s.topics['QNT-02-04'].mastered,false);});
test('imported note strings render as text rather than HTML',()=>{const seed={version:1,topics:{},notes:{'QNT-01-01':'<img src=x onerror=alert(1)>'},bookmarks:[],errors:[],attempts:[],activity:{},settings:{}};const h=harness('#notes',seed);assert(h.html().includes('&lt;img src=x onerror=alert(1)&gt;'));assert(!h.html().includes('<img src=x'));});
test('standalone HTML includes parseable source data and no local imports',()=>{const html=fs.readFileSync('GOV_JOBS_AZ.html','utf8');const scripts=[...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(m=>m[1]);assert.equal(scripts.length,2);assert(!/<script[^>]+src=/.test(html));assert(!/from '\.\/core.js'/.test(html));assert(!/<link[^>]+href="style.css"/.test(html));new vm.Script(scripts[0]);new vm.Script(scripts[1]);});
test('GitHub Pages entry uses relative assets and Raghavendra branding',()=>{const html=fs.readFileSync('index.html','utf8');assert(html.includes('Raghavendra'));assert(fs.existsSync('.nojekyll'));const urls=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1]).filter(u=>!u.startsWith('#'));for(const url of urls){assert(!url.startsWith('/'),'Asset must support project subpath: '+url);assert(fs.existsSync(url),'Missing asset: '+url);}assert(html.includes('src="web/app.js"'));assert(html.includes('src="web/data.js"'));const h=harness();assert(h.html().includes('BY RAGHAVENDRA'));assert(h.html().includes('Built by Pithani Raghavendra'));});
