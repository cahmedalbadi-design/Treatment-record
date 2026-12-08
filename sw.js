self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title || 'تنبيه',
      { body: d.body || '', dir: 'rtl', lang: 'ar', icon: 'apple-touch-icon.png' }),
    clients.matchAll({ includeUncontrolled: true, type: 'window' })
      .then(l => l.forEach(c => c.postMessage({ type: 'push', title: d.title || '', body: d.body || '' })))
  ]));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' })
    .then(l => l.length ? l[0].focus() : clients.openWindow('/')));
});
