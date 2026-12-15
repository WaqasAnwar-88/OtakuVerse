const CACHE="otakuverse-v3";
const FILES=["./","./index.html","./manifest.webmanifest","./assets/icon.svg"];
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await Promise.all(FILES.map(async file=>{
      try{await cache.add(file)}catch(error){console.warn("Optional offline asset unavailable:",file)}
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith("otakuverse-")&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin)return;
  if(event.request.mode==="navigate"||url.pathname.endsWith("/index.html")){
    event.respondWith((async()=>{
      try{
        const response=await fetch(event.request,{cache:"no-cache"});
        if(response.ok){const cache=await caches.open(CACHE);cache.put(event.request,response.clone())}
        return response;
      }catch(error){
        return (await caches.match(event.request))||(await caches.match("./index.html"))||Response.error();
      }
    })());
    return;
  }
  event.respondWith((async()=>{
    const cached=await caches.match(event.request);
    if(cached)return cached;
    try{
      const response=await fetch(event.request);
      if(response.ok){const cache=await caches.open(CACHE);cache.put(event.request,response.clone())}
      return response;
    }catch(error){return Response.error()}
  })());
});