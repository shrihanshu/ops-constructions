// Ledger pages and records always come from the authenticated server.
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>OPS Ledger</title><main style="font:18px system-ui;padding:8vw"><h1>OPS Ledger</h1><p>Connect to the internet to open your ledger.</p><p lang="hi">बही खोलने के लिए इंटरनेट से जुड़ें।</p><a href="/">Try again / पुनः प्रयास करें</a></main>',
    {status:503, headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
