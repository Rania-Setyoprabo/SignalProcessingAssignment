import { writeFileSync, readFileSync} from "node:fs"

const current = JSON.parse(readFileSync('currents.json', 'utf-8'))

let readings = ''

for (let i = 0; i + 1 <current.length; i = i + 2) {
    if (current[i + 1] > current [i]) {
        readings = readings + '1'
    } else {
        readings = readings + '0'
    }
}

writeFileSync('binary-data.txt', readings)