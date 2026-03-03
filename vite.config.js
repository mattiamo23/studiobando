import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const pdfInlinePlugin = {
  name: 'pdf-inline',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url && req.url.split('?')[0].endsWith('.pdf')) {
        res.setHeader('Content-Type', 'application/pdf')
        res.setHeader('Content-Disposition', 'inline')
      }
      next()
    })
  },
}

export default defineConfig({
  base: '/studiobando/',
  plugins: [tailwindcss(), pdfInlinePlugin],
})
