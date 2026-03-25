# wolk-secure-scan

Security scanning and compliance reporting toolkit for regulated engineering teams.

`wolk-secure-scan` gives teams a simple TypeScript CLI for checking infrastructure and application artifacts against lightweight policy rules, then exporting remediation-ready summaries.

## Features

- File and directory scanning for YAML, JSON, Terraform, and Dockerfile-like inputs
- Severity-ranked findings with remediation guidance
- Compliance hints for CIS Kubernetes, SOC 2, and HIPAA-aligned reviews
- Markdown or JSON output for CI pipelines and human review
- Extendable rules engine

## Quick start

```bash
npm install
npm run scan -- --target examples/sample-manifest.yaml
npm run scan -- --target examples -- --format json
```

## Current checks

- unpinned image tags
- missing read-only root filesystem
- missing resource requests/limits
- privileged mode
- privilege escalation
- missing non-root execution
- missing readiness/liveness probes
- host networking
- world-open CIDRs
- wildcard permissions

Built by [Wolk Inc](https://wolkinc.com).
