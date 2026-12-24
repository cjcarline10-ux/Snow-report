// Lets the Snow Report show alerts, and opens it when you tap one.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(l => l[0] ? l[0].focus() : self.clients.openWindow("./"))); });
