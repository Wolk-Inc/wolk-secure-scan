import { readFile } from 'node:fs/promises'
import { scanText } from '../rules/defaultRules.js'

export async function scanFile(filePath: string) {
  const text = await readFile(filePath, 'utf8')
  return scanText(text)
}
