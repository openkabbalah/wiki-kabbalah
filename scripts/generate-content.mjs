import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Load the 72 names data
const dataPath = '/tmp/nombres72.json'
let nombres72 = []

if (fs.existsSync(dataPath)) {
  nombres72 = JSON.parse(fs.readFileSync(dataPath, 'utf-8'))
} else {
  console.error('No se encontró /tmp/nombres72.json. Usando datos de respaldo.')
  // Fallback data with basic info
  nombres72 = [
    { numero: 1, nombre: 'Vehuiah', hebreo: 'והו', fechaInicio: '21/03', fechaFin: '25/03', significado: 'Voluntad y nuevos comienzos', meditacion: 'Visualiza letras de fuego (Vav-He-Vav). Pide la chispa divina para iniciar nuevos proyectos sin miedo.', gematria: 17, letras: 'Vav, Hei, Vav' },
    { numero: 2, nombre: 'Jeliel', hebreo: 'ילי', fechaInicio: '26/03', fechaFin: '30/03', significado: 'Amor y sabiduría', meditacion: 'Conecta con la energía del amor puro (Yod-Lamed-Yod) para traer paz a las relaciones en conflicto.', gematria: 50, letras: 'Yod, Lamed, Yod' },
  ]
}

const outputDir = path.join(__dirname, '..', 'src', 'content', 'nombres')
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true })

nombres72.forEach(n => {
  const slug = `${String(n.numero).padStart(2, '0')}-${n.nombre.toLowerCase().replace(/\s+/g, '-')}`
  const description = `${n.nombre} es el nombre ${n.numero} de los 72 Nombres de Dios en la Kabbalah. ${n.significado}. Rige del ${n.fechaInicio} al ${n.fechaFin}.`.substring(0, 160)
  
  // Clean the contenidoFull HTML to markdown-like text
  let bodyContent = ''
  if (n.contenidoFull) {
    // Convert HTML to simpler markdown-like content
    bodyContent = n.contenidoFull
      .replace(/<h1>/g, '## ')
      .replace(/<\/h1>/g, '\n\n')
      .replace(/<h2>/g, '### ')
      .replace(/<\/h2>/g, '\n\n')
      .replace(/<h3>/g, '#### ')
      .replace(/<\/h3>/g, '\n\n')
      .replace(/<p>/g, '')
      .replace(/<\/p>/g, '\n\n')
      .replace(/<strong>/g, '**')
      .replace(/<\/strong>/g, '**')
      .replace(/<em>/g, '*')
      .replace(/<\/em>/g, '*')
      .replace(/<ul>/g, '\n')
      .replace(/<\/ul>/g, '\n')
      .replace(/<li>/g, '- ')
      .replace(/<\/li>/g, '\n')
      .replace(/<br\s*\/?>/g, '\n')
      .replace(/<hr\s*\/?>/g, '\n---\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  }

  const content = `---
numero: ${n.numero}
nombre: "${n.nombre}"
hebreo: "${n.hebreo}"
fechaInicio: "${n.fechaInicio}"
fechaFin: "${n.fechaFin}"
significado: "${n.significado.replace(/"/g, '\\"')}"
meditacion: "${n.meditacion.replace(/"/g, '\\"')}"
gematria: ${n.gematria || 0}
letras: "${n.letras || ''}"
tags: "${(n.tags || '').replace(/"/g, '\\"')}"
linkYoutube: "${n.linkYoutube || ''}"
description: "${description.replace(/"/g, '\\"')}"
---

## ${n.nombre} — Nombre ${n.numero} de los 72 Nombres de Dios

**${n.hebreo}** — ${n.significado}

### Fechas de regencia

Este nombre sagrado rige del **${n.fechaInicio}** al **${n.fechaFin}** de cada año. Durante este período, su energía es especialmente potente para quienes trabajan con ella conscientemente.

### Meditación

${n.meditacion}

${n.letras ? `### Letras hebreas: ${n.letras}` : ''}

${n.gematria ? `### Gematría: ${n.gematria}` : ''}

${bodyContent}

---

### Trabajá con esta energía en IA72

Conectá con la energía de **${n.nombre}** todos los días dentro de [IA72](https://ia72.openkabbalah.org), donde recibís la meditación completa, el significado profundo y la guía para integrar este nombre en tu vida cotidiana.
`
  fs.writeFileSync(path.join(outputDir, `${slug}.md`), content)
  console.log(`✅ ${slug}.md`)
})

console.log(`\n🎉 ${nombres72.length} archivos generados en ${outputDir}`)
