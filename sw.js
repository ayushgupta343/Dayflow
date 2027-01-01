self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.hostname.endsWith('supabase.co')) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open('planner').then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
