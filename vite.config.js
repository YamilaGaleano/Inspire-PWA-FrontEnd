import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    VitePWA({
      //Utilizando un custom service worker
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'custom-sw.js',

      //Service Worker se registra automáticamente y actualiza cuando hay una nueva versión disponible
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'robots.txt', 'apple-touch-icon.png'],
        //Web app manifest que permite la instalación de la app en el dispositivo y que funcione como una app nativa
        manifest: {
          name: 'Inspire - Agenda',
          short_name: 'Inspire',
          description: 'Aplicación de agenda para la barberia Inspire',
          theme_color: '#ffffff',
          background_color: '#ffffff',
          //Display mode de la app, puede ser fullscreen, standalone, minimal-ui o browser
          //En este caso se usa standalone para que la app se vea como una app nativa
          display: 'standalone',
          start_url: '/',
          //Iconos de la app (ver si es posible conseguir png de los tamaños requeridos)
          icons: [
            {
              src: 'public/assets/logo-nbse-transparent-fixed.png',
              sizes: '192x192',
              type: 'image/png'
            },
            {
              src: 'public/assets/logo-nbse-transparent-fixed.png',
              sizes: '512x512',
              type: 'image/png'
            },
            {
              src: 'public/assets/logo-nbse-transparent-fixed.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable'
            }
          ]
        }
      })
    ]
})
