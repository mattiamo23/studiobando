const fs = require('fs')
const files = fs.readdirSync('.').filter(f => f.startsWith('tmp_') && f.endsWith('.txt'))
let allText = ''
for (const f of files) {
  const content = fs.readFileSync(f, 'utf8')
  allText += '===FILE: ' + f + '===\n' + content + '\n\n'
}
fs.writeFileSync('all_texts.txt', allText, 'utf8')
console.log('saved, total chars:', allText.length)
