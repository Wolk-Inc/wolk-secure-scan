# wolk-secure-scan

Security scanning and compliance reporting toolkit for regulated engineering teams.

`wolk-secure-scan` gives teams a simple TypeScript CLI for checking infrastructure and application artifacts against lightweight policy rules, then exporting remediation-ready summaries.

## Features

- File-system and manifest scanning
- Severity-ranked findings
- Compliance-focused Markdown output
- Extendable rules engine

## Quick start

```bash
npm install
npm run scan -- --target examples/sample-manifest.yaml
```

Built by [Wolk Inc](https://wolkinc.com).
