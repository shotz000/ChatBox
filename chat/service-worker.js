self.addEventListener("install", event => {
    event.waitUntil(
        caches.open("app-ChatBox-cache").then(cache => {
            return cache.addAll ([
                "index.html",
                "manifest.json",
                "krai-192.png",
                "krai-512.png"
            ]);
        })
    );
});

self.addEventListener("fetch",event => {
    event.respondWith(
        caches.match(event.request).then(response => response || fetch(event.request))
    );
});