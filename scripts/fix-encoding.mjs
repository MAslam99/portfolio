import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// Windows-1252 code points for bytes 0x80..0x9F
const cp1252 = {
  0x80: 0x20ac, 0x82: 0x201a, 0x83: 0x0192, 0x84: 0x201e, 0x85: 0x2026, 0x86: 0x2020,
  0x87: 0x2021, 0x88: 0x02c6, 0x89: 0x2030, 0x8a: 0x0160, 0x8b: 0x2039, 0x8c: 0x0152,
  0x8e: 0x017d, 0x91: 0x2018, 0x92: 0x2019, 0x93: 0x201c, 0x94: 0x201d, 0x95: 0x2022,
  0x96: 0x2013, 0x97: 0x2014, 0x98: 0x02dc, 0x99: 0x2122, 0x9a: 0x0161, 0x9b: 0x203a,
  0x9c: 0x0153, 0x9e: 0x017e, 0x9f: 0x0178,
}
const reverse = new Map()
for (let b = 0; b < 256; b++) {
  const cp = cp1252[b] ?? b
  reverse.set(cp, b)
}

function unmojibake(text) {
  const bytes = []
  for (const ch of text) {
    const cp = ch.codePointAt(0)
    if (cp < 256 || reverse.has(cp)) {
      bytes.push(reverse.get(cp) ?? cp)
    } else {
      // not representable in cp1252 — encode as utf8 passthrough
      for (const b of Buffer.from(ch, 'utf8')) bytes.push(b)
    }
  }
  return Buffer.from(bytes).toString('utf8')
}

const files = []
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) walk(p)
    else if (/\.(tsx|ts|css|html)$/.test(e.name)) files.push(p)
  }
}
walk('src')

let fixed = 0
for (const f of files) {
  const original = readFileSync(f, 'utf8')
  const repaired = unmojibake(original)
  if (repaired !== original) {
    // only write if the repair removes the mojibake signature
    if (/Â|â€|Ã/.test(original) && !/Â|â€|Ã/.test(repaired)) {
      writeFileSync(f, repaired, 'utf8')
      fixed++
      console.log('fixed', f)
    } else {
      console.log('skipped (uncertain)', f)
    }
  }
}
console.log('total fixed:', fixed)
