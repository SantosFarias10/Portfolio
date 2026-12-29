import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  /*
    Esto hace que los archivos del sitio carguen correctamente bajo la URL del repo,
    que tendrá esta forma: https://santosfarias10.github.io/Portfolio/.
  */
  base: '/Portfolio/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
