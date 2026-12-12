import { mkdirSync, writeFileSync } from 'node:fs'

const line = 'Restart now to install updates. Your 40 unsaved tabs have been notified and are already grieving.'

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', line)
console.log(line)
