// Service Worker für Fatletics (PWA-Installation & Web-Push-Benachrichtigungen)
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Eingehende Push-Nachricht auf dem Sperrbildschirm anzeigen
self.addEventListener('push', (event) => {
  let payload = {
    title: 'Fatletics 💪',
    body: 'Neues Update von eurem Team!'
  };
  try {
    if (event.data) {
      payload = { ...payload, ...event.data.json() };
    }
  } catch (e) {
    if (event.data) payload.body = event.data.text();
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: './icon-512.png',
      badge: './icon-512.png',
      vibrate: [200, 100, 200],
      data: { url: './index.html' }
    })
  );
});

// Klick auf die Push-Benachrichtigung öffnet direkt die Fatletics-App
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./index.html');
    })
  );
});