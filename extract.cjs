const fs = require('fs')
const { PDFParse } = require('pdf-parse')

const parse = (buf) => new PDFParse().parse(buf)

const files = fs.readdirSync('./public/pdf').filter(f => f.endsWith('.pdf'))

;(async () => {
  for (const f of files) {
    try {
      const buf = fs.readFileSync('./public/pdf/' + f)
      const d = await parse(buf)
      fs.writeFileSync('./tmp_' + f + '.txt', d.text)
      console.log('OK:', f, '- chars:', d.text.length)
    } catch (e) {
      console.error('ERR:', f, e.message)
    }
  }
})()
