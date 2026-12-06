/* Proto+ 1.2.1: online recovery. Deliberately NO fetch handler. */
'use strict';
const VERSION='1.2.1';
const prefix='proto-mais:'+self.registration.scope+':';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  try{
    const keys=await caches.keys();
    await Promise.allSettled(keys.filter(key=>key.startsWith(prefix)).map(key=>caches.delete(key)));
  }catch(e){}
  await self.clients.claim();
})()));
// Older open tabs may ask whether their offline cache is ready.
self.addEventListener('message',event=>{
  if(event.data?.type==='CHECK_CACHE'&&event.ports?.[0])event.ports[0].postMessage({ready:false,version:VERSION});
  if(event.data?.type==='ACTIVATE_UPDATE')event.waitUntil(self.skipWaiting());
});
