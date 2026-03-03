import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dir = dirname(fileURLToPath(import.meta.url))
const dataDir = join(__dir, 'src', 'data')

const batchFiles = ['batch1.js', 'batch2.js', 'batch3a.js', 'batch3b.js', 'batch3c.js']

function extractArray(text, varName) {
  // Find the variable declaration and extract the array content
  const startIdx = text.indexOf(`const ${varName} = [`)
  if (startIdx === -1) {
    console.warn(`WARNING: ${varName} not found`)
    return []
  }
  const bracketStart = text.indexOf('[', startIdx)
  
  // Find matching closing bracket
  let depth = 0
  let i = bracketStart
  while (i < text.length) {
    if (text[i] === '[') depth++
    else if (text[i] === ']') {
      depth--
      if (depth === 0) break
    }
    i++
  }
  
  const arrayContent = text.slice(bracketStart + 1, i).trim()
  return arrayContent
}

const allMC = []
const allOpen = []

const varNames = [
  ['b1mc', 'b1open'],
  ['b2mc', 'b2open'],
  ['b3amc', 'b3aopen'],
  ['b3bmc', 'b3bopen'],
  ['b3cmc', 'b3copen'],
]

for (let idx = 0; idx < batchFiles.length; idx++) {
  const file = batchFiles[idx]
  const [mcVar, openVar] = varNames[idx]
  const text = readFileSync(join(dataDir, file), 'utf8')
  
  const mcContent = extractArray(text, mcVar)
  const openContent = extractArray(text, openVar)
  
  if (mcContent) allMC.push(mcContent)
  if (openContent) allOpen.push(openContent)
  
  console.log(`✓ Processed ${file} (${mcVar}, ${openVar})`)
}

// Combine and renumber IDs
function combineAndRenumber(sections) {
  const combined = sections.filter(Boolean).join(',\n')
  // We'll renumber by parsing the objects - use regex to replace id: N patterns
  // First, wrap in array to make it valid, then we inject
  return combined
}

const mcCombined = allMC.join(',\n')
const openCombined = allOpen.join(',\n')

// Renumber IDs by regex - replace id: <number>, patterns sequentially
let mcIdCounter = 1
let openIdCounter = 1

const mcRenumbered = mcCombined.replace(/\bid:\s*\d+,/g, () => `id: ${mcIdCounter++},`)
const openRenumbered = openCombined.replace(/\bid:\s*\d+,/g, () => `id: ${openIdCounter++},`)

const output = `export const domandeMultipla = [
${mcRenumbered}
]

export const domandeAperte = [
${openRenumbered}
]
`

writeFileSync(join(dataDir, 'domande.js'), output, 'utf8')
console.log(`\n✅ domande.js written!`)
console.log(`   MC questions:   ${mcIdCounter - 1}`)
console.log(`   Open questions: ${openIdCounter - 1}`)
console.log(`   Total:          ${mcIdCounter + openIdCounter - 2}`)
