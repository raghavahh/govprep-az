export function createPwa({notify}){
 let deferredPrompt=null,registration=null,updateRequested=false;
 const state={supported:false,offlineReady:false,online:typeof navigator==='undefined'?true:navigator.onLine!==false,installed:false,updateReady:false,installable:false};
 function refresh(){if(typeof document==='undefined')return;const badge=document.getElementById('connection-status');if(badge){badge.textContent=!state.online?'Offline · videos need internet':state.offlineReady?'Offline study ready':'Online';badge.className='connection-status '+(!state.online?'offline':state.offlineReady?'ready':'');}const update=document.getElementById('app-update');if(update){update.hidden=!state.updateReady;}const status=document.getElementById('pwa-status');if(status)status.textContent=state.offlineReady?'Ready: topics, guides, questions and the app interface are cached for offline use.':'Open the hosted website while connected and wait for offline setup to complete.';}
 async function init(){
  if(typeof navigator==='undefined'||typeof location==='undefined'||!/^https?:$/.test(location.protocol))return;
  state.supported='serviceWorker' in navigator;state.installed=Boolean(window.matchMedia?.('(display-mode: standalone)').matches)||navigator.standalone===true;
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredPrompt=event;state.installable=true;refresh();});
  window.addEventListener('appinstalled',()=>{state.installed=true;state.installable=false;deferredPrompt=null;notify('App installed. Your study space is ready.');refresh();});
  window.addEventListener('online',()=>{state.online=true;refresh();registration?.update().catch(()=>{});});window.addEventListener('offline',()=>{state.online=false;refresh();});
  if(!state.supported)return;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{state.updateReady=false;refresh();if(updateRequested)location.reload();});
  try{
   const revision=document.querySelector('meta[name="app-version"]')?.content||'development';
   registration=await navigator.serviceWorker.register(new URL('./sw.js?v='+encodeURIComponent(revision),document.baseURI),{scope:new URL('./',document.baseURI).pathname,updateViaCache:'none'});
   const waiting=()=>{state.updateReady=Boolean(registration.waiting);refresh();};waiting();
   registration.addEventListener('updatefound',()=>{const worker=registration.installing;if(worker)worker.addEventListener('statechange',()=>{if(worker.state==='installed'){waiting();if(!navigator.serviceWorker.controller){state.offlineReady=true;refresh();}}});});
   await navigator.serviceWorker.ready;state.offlineReady=true;refresh();registration.update().catch(()=>{});
  }catch{notify('Offline setup did not finish. You can still study online and export your progress.');}
 }
 async function install(){if(state.installed){notify('This app is already installed.');return;}if(deferredPrompt){const prompt=deferredPrompt;deferredPrompt=null;await prompt.prompt();const result=await prompt.userChoice;state.installable=false;notify(result.outcome==='accepted'?'Installation requested.':'You can install later from your browser menu.');refresh();return;}notify('In Chrome or Edge: browser menu → Install app. On iPhone: Share → Add to Home Screen. Availability depends on your browser.');}
 function update(){if(registration?.waiting){updateRequested=true;registration.waiting.postMessage({type:'SKIP_WAITING'});}else{state.updateReady=false;refresh();notify('You are using the current available version.');}}
 return {state,init,install,update,refresh};
}
