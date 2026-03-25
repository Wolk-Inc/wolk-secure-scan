import type { Finding } from '../rules/defaultRules.js'

export function toMarkdown(findings: Finding[]) {
  return [
    '# wolk-secure-scan report',
    '',
    ...findings.map((finding) => `- **${finding.severity.toUpperCase()}** \`${finding.id}\`: ${finding.message}`),
  ].join('\n')
}
