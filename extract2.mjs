import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Path al worker per Node.js
const workerPath = path.join(__dirname, 'node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs')
pdfjsLib.GlobalWorkerOptions.workerSrc = `file:///${workerPath.replace(/\\/g, '/')}`

async function extractText(pdfPath) {
  const data = new Uint8Array(fs.readFileSync(pdfPath))
  const doc = await pdfjsLib.getDocument({
    data,
    useWorkerFetch: false,
    isEvalSupported: false,
    useSystemFonts: true,
  }).promise
  let text = ''
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i)
    const content = await page.getTextContent()
    text += content.items.map(s => s.str).join(' ') + '\n'
  }
  return text
}

const pdfDir = path.join(__dirname, 'public/pdf')
const files = fs.readdirSync(pdfDir).filter(f => f.endsWith('.pdf'))

for (const f of files) {
  try {
    const text = await extractText(path.join(pdfDir, f))
    const outFile = path.join(__dirname, 'tmp_' + f.replace('.pdf', '') + '.txt')
    fs.writeFileSync(outFile, text)
    console.log('OK:', f, '| chars:', text.length)
  } catch (e) {
    console.error('ERR:', f, e.message)
  }
}
