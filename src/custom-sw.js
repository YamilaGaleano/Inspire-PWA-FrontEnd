import { precacheAndRoute } from 'workbox-precaching'
import { registerRoute } from 'workbox-routing'
import { CacheFirst, StaleWhileRevalidate, NetworkFirst } from 'workbox-strategies'
import { ExpirationPlugin } from 'workbox-expiration'

// Service Worker personalizado con estrategias de cache para fuentes, imagenes y API requests


// ⚙️ Precargar archivos estáticos generados en el build
precacheAndRoute(self.__WB_MANIFEST)

// 🖼️ Imágenes: mostrar rápido desde caché, actualizar en segundo plano
registerRoute(
  ({ request }) => request.destination === 'image',
  new StaleWhileRevalidate({
    cacheName: 'images-cache',
    plugins: [
    // Limitar el tamaño de la caché en entradas y tiempo
      new ExpirationPlugin({
        maxEntries: 60,
        maxAgeSeconds: 30 * 24 * 60 * 60, // 30 días
      }),
    ],
  })
)

// 🔤 Fuentes: usar caché primero, ideal si no cambian seguido
registerRoute(
  ({ request }) => request.destination === 'font',
  new CacheFirst({
    cacheName: 'fonts-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 20,
        maxAgeSeconds: 60 * 24 * 60 * 60, // 60 días
      }),
    ],
  })
)

// 🌐 API externa: obtener de red primero, con fallback a caché si no hay conexión
registerRoute(
  ({ url }) => url.origin === 'https://api.example.com', // cambia esto por tu API real
  new NetworkFirst({
    cacheName: 'api-cache',
    networkTimeoutSeconds: 3,
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 7 * 24 * 60 * 60, // 7 días
      }),
    ],
  })
)
