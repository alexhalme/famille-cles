// Garde la page pour l'usage hors ligne. Le reseau d'abord : une nouvelle version publiee
// remplace l'ancienne des la visite suivante en ligne ; sans reseau, on sert la copie gardee.
// Ne couvre que ce dossier, et seulement les requetes vers ce meme site (jamais drand).
const CACHE = "famille-cles";
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.add("./")).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).then((r) => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === "navigate" ? caches.match("./") : Response.error())))
  );
});
