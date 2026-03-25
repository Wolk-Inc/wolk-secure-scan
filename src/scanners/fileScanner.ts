import { readFile, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { scanText } from '../rules/defaultRules.js'

const SCANNABLE_NAMES = new Set(['dockerfile'])
const SCANNABLE_EXTENSIONS = new Set(['.yaml', '.yml', '.json', '.tf', '.conf'])

async function listFiles(targetPath: string): Promise<string[]> {
  const targetStat = await stat(targetPath)

  if (targetStat.isFile()) {
    return [targetPath]
  }

  const entries = await readdir(targetPath, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((entry) => {
      const fullPath = path.join(targetPath, entry.name)
      return entry.isDirectory() ? listFiles(fullPath) : [fullPath]
    }),
  )

  return files.flat()
}

function isScannable(filePath: string) {
  const extension = path.extname(filePath).toLowerCase()
  const baseName = path.basename(filePath).toLowerCase()
  return SCANNABLE_EXTENSIONS.has(extension) || SCANNABLE_NAMES.has(baseName)
}

export async function scanFile(targetPath: string) {
  const files = await listFiles(targetPath)
  const findings = []

  for (const filePath of files.filter(isScannable)) {
    const text = await readFile(filePath, 'utf8')
    findings.push(...scanText(text, { filePath }))
  }

  return findings
}
