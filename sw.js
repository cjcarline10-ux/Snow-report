// Tapping an alert that the open page made itself brings the site up. OneSignal does the rest, also when the site is closed.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => { if (!e.notification.data?.page) return; e.stopImmediatePropagation(); e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(l => { const w = l.find(x => x.url.startsWith(self.registration.scope)); return w ? w.focus() : self.clients.openWindow("./"); })); });
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
