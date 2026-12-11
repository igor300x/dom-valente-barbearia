// Baixa as fotos do design (Stitch) para a pasta public/images.
// Uso:  npm run imagens          (não sobrescreve arquivos que já existem)
//       npm run imagens -- --forcar   (baixa tudo de novo)
import { mkdir, writeFile, access } from 'node:fs/promises'
import { IMAGE_FILES } from '../src/data/images.js'

const forcar = process.argv.includes('--forcar')
await mkdir('public/images', { recursive: true })

for (const [url, file] of IMAGE_FILES) {
  const destino = `public/images/${file}`
  const jaExiste = await access(destino).then(() => true, () => false)
  if (jaExiste && !forcar) { console.log(`= ${file} (já existe)`); continue }
  try {
    const resposta = await fetch(url)
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`)
    await writeFile(destino, Buffer.from(await resposta.arrayBuffer()))
    console.log(`✓ ${file}`)
  } catch (erro) {
    console.log(`✗ ${file}: ${erro.message}`)
  }
}
