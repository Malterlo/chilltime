// Runs in the background, only for notifications. It keeps no pages, so the app is never stale.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

self.addEventListener('push', (e) => {
  const { title = 'ChillTime', body = '', tag, url = '#/' } = e.data?.json() ?? {}
  // `renotify` rings again when a newer notice takes the place of an older one.
  e.waitUntil(self.registration.showNotification(title, { body, tag, renotify: !!tag, icon: 'icon-192.png', data: { url } }))
})

self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  const { url } = e.notification.data
  e.waitUntil((async () => {
    const [open] = await self.clients.matchAll({ type: 'window' })
    if (!open) return self.clients.openWindow(`./${url}`)
    open.postMessage({ open: url })
    await open.focus()
  })())
})
