import type { Finding } from '../types.js'

export function toMarkdown(findings: Finding[]) {
  const counts = findings.reduce(
    (acc, finding) => {
      acc[finding.severity] += 1
      return acc
    },
    { high: 0, medium: 0, low: 0 },
  )

  return [
    '# wolk-secure-scan report',
    '',
    `- High: ${counts.high}`,
    `- Medium: ${counts.medium}`,
    `- Low: ${counts.low}`,
    '',
    ...findings.map(
      (finding) =>
        [
          `## ${finding.severity.toUpperCase()} — ${finding.id}`,
          '',
          `- File: ${finding.filePath ?? 'inline-input'}`,
          `- Message: ${finding.message}`,
          `- Remediation: ${finding.remediation}`,
          `- Frameworks: ${finding.frameworks.join(', ')}`,
          '',
        ].join('\n'),
    ),
  ].join('\n')
}
