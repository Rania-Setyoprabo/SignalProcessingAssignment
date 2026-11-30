import { readFileSync } from 'node:fs'

const readings = readFileSync ('binary-data.txt', 'utf-8')

let text = ''

for (let i=0; i + 8 <= readings.length; i = i + 8) {
    const group = readings.slice(i, i + 8)
    const code = Number.parseInt(group, 2)
    text = text + String.fromCodePoint(code)
}

console.log(text)