/* LINE 對話整理：接收手機「分享」過來的 LINE 聊天紀錄（Web Share Target）。
   分享的檔案先放進本機快取，再轉回首頁由網頁讀取；不會上傳到任何伺服器。 */
const SHARE_CACHE = "stark-line-share";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "POST" || !url.pathname.endsWith("/share")) return;
  e.respondWith((async () => {
    try {
      const fd = await e.request.formData();
      const cache = await caches.open(SHARE_CACHE);
      let n = 0;
      for (const f of fd.getAll("files")) {
        if (!f || typeof f === "string") continue;
        await cache.put("./shared/" + Date.now() + "-" + (n++), new Response(f, {headers: {"x-name": encodeURIComponent(f.name || "line.txt")}}));
      }
      const text = String(fd.get("text") || "");
      if (!n && text.trim()) {
        await cache.put("./shared/" + Date.now() + "-t", new Response(text, {headers: {"x-name": encodeURIComponent((fd.get("title") || "LINE聊天") + ".txt")}}));
      }
    } catch (err) {}
    return Response.redirect(new URL("./?shared=1#upload", self.registration.scope).href, 303);
  })());
});
