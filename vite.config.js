// Vite é a ferramenta que roda o projeto em desenvolvimento e gera o build final.
import { defineConfig } from 'vite'
// Plugin que ensina o Vite a entender JSX (a sintaxe "HTML dentro do JavaScript" do React).
import react from '@vitejs/plugin-react'

// Exporta a configuração do projeto.
export default defineConfig({
  plugins: [react()], // Ativa o suporte ao React.
})
