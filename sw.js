const CACHE_NAME="v24-secret-videos-final";
const APP_SHELL=[
  "./index.html",
  "./v2.html",
  "./v2.css",
  "./v2.js",
  "./manifest.webmanifest",
  "./icon.svg",
  "./Meta_AI_934716284_2454458411967767_6900474793277959294_n_20261224_135319.webp",
  "./Meta_AI_935258549_2192002538080318_2399514534915998293_n_20261224_135334.webp",
  "./Meta_AI_935258575_1497387255055124_2375738759956113521_n_20261221_164727.webp",
  "./Meta_AI_936119096_2661769967632474_8766290306574970517_n_20261221_164731.webp",
  "./Meta_AI_936119282_1159791746923529_2228319834758599313_n_20261224_135305.webp",
  "./Meta_AI_938275945_2762609987507349_2907522618586205114_n_20261223_154703.webp",
  "./Meta_AI_981607985_1685142331346096_1573296004665294258_n_20261224_135311.webp",
  "./Meta_AI_981770266_1185783403997405_2739028067975731771_n_20261224_135326.webp",
  "./Meta_AI_981905867_2495280937881763_277011503396026654_n_20261224_135341.webp",




];
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(
    keys.filter(key=>key!==CACHE_NAME&&(key.startsWith("my-life-system-365-")||/^v\d+-/.test(key))).map(key=>caches.delete(key))
  )).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;

  if(request.mode==="navigate"){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request);
        if(response.ok){
          const copy=response.clone();
          const cache=await caches.open(CACHE_NAME);
          await cache.put(request,copy);
        }
        return response;
      }catch(error){
        return (await caches.match(request))||
          (await caches.match("./index.html"))||
          (await caches.match("./v2.html"))||
          Response.error();
      }
    })());
    return;
  }

  if(url.pathname.endsWith("/v2.js")||url.pathname==="/v2.js"){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request);
        if(response.ok){
          const copy=response.clone();
          const cache=await caches.open(CACHE_NAME);
          await cache.put(new URL("./v2.js",self.location.href).href,copy);
        }
        return response;
      }catch(error){
        return (await caches.match(new URL("./v2.js",self.location.href).href))||
          (await caches.match("./v2.js"))||
          Response.error();
      }
    })());
    return;
  }

  if(APP_SHELL.some(path=>new URL(path,self.location.href).href===url.href)){
    event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}
      return response;
    })));
  }
});
