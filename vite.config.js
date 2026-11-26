import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // ATENÇÃO: Deve ser exatamente o nome do seu repositório no GitHub entre barras!
  base: '/pdi-quest/',
})