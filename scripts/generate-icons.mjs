import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
let sharp;try{sharp=require('sharp');}catch{sharp=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1207-868-0_26.1207.868.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/sharp');}
fs.mkdirSync('web/icons',{recursive:true});
const svg=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="110" fill="#1f5946"/><path d="M105 345 214 154h73l116 191h-92l-61-113-60 113Z" fill="white"/><path d="M207 320h107" stroke="#c7e89d" stroke-width="27"/><path d="M120 387h275" stroke="#b8d7c7" stroke-width="9" stroke-linecap="round"/></svg>');
for(const size of [192,512])await sharp(svg).resize(size,size).png().toFile(`web/icons/icon-${size}.png`);
await sharp(svg).resize(180,180).png().toFile('web/icons/apple-touch-icon.png');
const mask=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#1f5946"/><path d="m146 330 79-151h57l87 151h-70l-47-88-46 88Z" fill="white"/><path d="M219 312h81" stroke="#c7e89d" stroke-width="22"/></svg>');
await sharp(mask).resize(512,512).png().toFile('web/icons/maskable-512.png');
console.log('Generated 192px, 512px, maskable and Apple app icons.');
