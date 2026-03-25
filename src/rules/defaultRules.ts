import type { Finding } from '../types.js'

type ScanOptions = {
  filePath?: string
}

function finding(base: Omit<Finding, 'filePath'>, filePath?: string): Finding {
  return { ...base, filePath }
}

export function scanText(text: string, options: ScanOptions = {}): Finding[] {
  const findings: Finding[] = []
  const { filePath } = options

  if (text.includes('latest')) {
    findings.push(finding({
      id: 'unpinned-image-tag',
      severity: 'medium',
      message: 'Container image uses the latest tag. Pin exact image versions for better rollback and traceability.',
      remediation: 'Replace floating tags with immutable image digests or explicit version numbers in deployable manifests.',
      frameworks: ['CIS Kubernetes', 'SOC 2'],
    }, filePath))
  }

  if (!text.includes('readOnlyRootFilesystem')) {
    findings.push(finding({
      id: 'missing-readonly-root-fs',
      severity: 'low',
      message: 'Consider enabling readOnlyRootFilesystem for container workloads.',
      remediation: 'Set securityContext.readOnlyRootFilesystem to true and mount writable paths explicitly.',
      frameworks: ['CIS Kubernetes'],
    }, filePath))
  }

  if (!text.includes('resources:')) {
    findings.push(finding({
      id: 'missing-resources',
      severity: 'medium',
      message: 'No CPU or memory requests/limits were detected.',
      remediation: 'Define requests and limits so scheduler placement, cost controls, and OOM behavior are predictable.',
      frameworks: ['CIS Kubernetes', 'SOC 2'],
    }, filePath))
  }

  if (text.includes('privileged: true')) {
    findings.push(finding({
      id: 'privileged-container',
      severity: 'high',
      message: 'Privileged container mode was detected.',
      remediation: 'Remove privileged mode and grant only the explicit capabilities the workload needs.',
      frameworks: ['CIS Kubernetes', 'HIPAA'],
    }, filePath))
  }

  if (text.includes('allowPrivilegeEscalation: true')) {
    findings.push(finding({
      id: 'allow-privilege-escalation',
      severity: 'high',
      message: 'allowPrivilegeEscalation is enabled.',
      remediation: 'Set allowPrivilegeEscalation to false unless a documented exception exists.',
      frameworks: ['CIS Kubernetes', 'SOC 2'],
    }, filePath))
  }

  if (!text.includes('runAsNonRoot')) {
    findings.push(finding({
      id: 'missing-runasnonroot',
      severity: 'medium',
      message: 'Container manifests do not explicitly require non-root execution.',
      remediation: 'Set securityContext.runAsNonRoot to true and define a non-root user ID where possible.',
      frameworks: ['CIS Kubernetes', 'HIPAA'],
    }, filePath))
  }

  if (!text.includes('readinessProbe')) {
    findings.push(finding({
      id: 'missing-readiness-probe',
      severity: 'medium',
      message: 'No readiness probe was detected.',
      remediation: 'Add a readiness probe so traffic is only sent to healthy containers.',
      frameworks: ['CIS Kubernetes', 'SOC 2'],
    }, filePath))
  }

  if (!text.includes('livenessProbe')) {
    findings.push(finding({
      id: 'missing-liveness-probe',
      severity: 'low',
      message: 'No liveness probe was detected.',
      remediation: 'Add a liveness probe to improve recovery from hung processes.',
      frameworks: ['CIS Kubernetes'],
    }, filePath))
  }

  if (text.includes('hostNetwork: true')) {
    findings.push(finding({
      id: 'host-network-enabled',
      severity: 'high',
      message: 'hostNetwork is enabled, expanding the workload network blast radius.',
      remediation: 'Disable hostNetwork unless the workload explicitly requires host-level networking.',
      frameworks: ['CIS Kubernetes', 'HIPAA'],
    }, filePath))
  }

  if (text.includes('0.0.0.0/0')) {
    findings.push(finding({
      id: 'world-open-ingress',
      severity: 'high',
      message: 'A world-open CIDR (0.0.0.0/0) was detected.',
      remediation: 'Restrict ingress to approved ranges, VPNs, or load balancer tiers.',
      frameworks: ['SOC 2', 'HIPAA'],
    }, filePath))
  }

  if (text.includes('"*"') || text.includes("'*'")) {
    findings.push(finding({
      id: 'wildcard-permissions',
      severity: 'high',
      message: 'Wildcard permissions were detected in policy-like content.',
      remediation: 'Replace wildcard permissions with least-privilege actions and resources.',
      frameworks: ['SOC 2', 'HIPAA'],
    }, filePath))
  }

  return findings
}
