export type Finding = {
  id: string
  severity: 'low' | 'medium' | 'high'
  message: string
}

export function scanText(text: string): Finding[] {
  const findings: Finding[] = []

  if (text.includes('latest')) {
    findings.push({
      id: 'unpinned-image-tag',
      severity: 'medium',
      message: 'Container image uses the latest tag. Pin exact image versions for better rollback and traceability.',
    })
  }

  if (!text.includes('readOnlyRootFilesystem')) {
    findings.push({
      id: 'missing-readonly-root-fs',
      severity: 'low',
      message: 'Consider enabling readOnlyRootFilesystem for container workloads.',
    })
  }

  if (!text.includes('resources:')) {
    findings.push({
      id: 'missing-resources',
      severity: 'medium',
      message: 'No CPU or memory requests/limits were detected.',
    })
  }

  return findings
}
