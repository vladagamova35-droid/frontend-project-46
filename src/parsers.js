import fs from 'node:fs'
import path from 'node:path'

const parseFile = (filepath) => {
    const fullPath = path.resolve(process.cwd(), filepath)
    const ext = path.extname(fullPath).toLowerCase()
    const content = fs.readFileSync(fullPath, 'utf-8')

    if (ext === '.json') {
        return JSON.parse(content)
    }

    throw new Error(`Unsupported file extension: ${ext}`);
}

export default parseFile