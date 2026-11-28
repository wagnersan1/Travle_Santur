import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cabecalhosSeguranca, gerarHtaccess } from './seguranca.config.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const cabecalhos = cabecalhosSeguranca({
    catalogoApiUrl:
      env.VITE_CATALOGO_API_URL || 'https://catalogo-travel-santur.wagnerbarrossantana.workers.dev',
  })

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'travel-santur-htaccess',
        apply: 'build',
        generateBundle() {
          this.emitFile({ type: 'asset', fileName: '.htaccess', source: gerarHtaccess(cabecalhos) })
        },
      },
    ],
    build: {
      sourcemap: false, // não publica o código-fonte original
    },
    server: {
      host: 'localhost', // servidor de desenvolvimento só na sua máquina
    },
    preview: {
      headers: cabecalhos, // npm start / vite preview
    },
  }
})
