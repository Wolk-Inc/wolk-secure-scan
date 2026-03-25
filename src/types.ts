export type FindingSeverity = 'low' | 'medium' | 'high'

export type Finding = {
  id: string
  severity: FindingSeverity
  message: string
  remediation: string
  frameworks: string[]
  filePath?: string
}
