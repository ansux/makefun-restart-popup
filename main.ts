import { mkdirSync, writeFileSync } from 'node:fs'

// The honest version of the mid-work restart popup: no fake "later" button,
// just the truth about what is about to happen to your unsaved tabs.
const line = 'Restart now to install updates. Your 40 unsaved tabs have been notified and are already grieving.'

if (line.length > 199)
  throw new Error(`entry line is ${line.length} characters, over the 199 limit`)

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', line)
console.log(line)
