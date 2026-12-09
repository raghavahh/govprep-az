import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
const dependencyRoot='C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1207-868-0_26.1207.868.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules';
const require=createRequire(import.meta.url);
let JSZip;try{JSZip=require('jszip');}catch{JSZip=require(path.join(dependencyRoot,'jszip'));}
const destination=path.join(process.env.TEMP||process.env.TMP||process.cwd(),'govjobs_az_delivery');
fs.mkdirSync(destination,{recursive:true});
const zip=new JSZip();
const files=['package.json','server.mjs','README.md','VERIFICATION.md','LEARNING_DESIGN.md','gov-jobs-az-lifetime-v2.json','gov-jobs-az-lifetime-v2.md','lessons.json','research-candidates.json','selections.json','selections-expanded.json','GOV_JOBS_AZ.html','index.html','manifest.webmanifest','sw.js','.nojekyll'];
for(const f of files)zip.file(f,fs.readFileSync(f));
function addDirectory(dir){for(const f of fs.readdirSync(dir)){const p=path.join(dir,f);if(fs.statSync(p).isDirectory())addDirectory(p);else zip.file(p.replace(/\\/g,'/'),fs.readFileSync(p));}}
for(const dir of ['web','scripts','tests','dist'])addDirectory(dir);
const zipped=await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE',compressionOptions:{level:9}});
fs.writeFileSync(path.join(destination,'GOV_JOBS_AZ_Source.zip'),zipped);
fs.writeFileSync('GOV_JOBS_AZ_Source.zip',zipped);
for(const f of ['GOV_JOBS_AZ.html','README.md','VERIFICATION.md'])fs.copyFileSync(f,path.join(destination,f));
const check=await JSZip.loadAsync(zipped);
for(const f of files){if(!check.file(f))throw Error('Missing package file '+f);}
console.log(JSON.stringify({directory:destination,zipBytes:zipped.length,standaloneBytes:fs.statSync('GOV_JOBS_AZ.html').size,files:Object.keys(check.files).length}));
