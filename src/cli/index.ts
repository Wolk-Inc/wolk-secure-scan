import { Command } from 'commander'
import { scanFile } from '../scanners/fileScanner.js'
import { toMarkdown } from '../reporting/markdown.js'

const program = new Command()

program
  .requiredOption('-t, --target <path>')
  .action(async ({ target }) => {
    const findings = await scanFile(target)
    console.log(toMarkdown(findings))
  })

program.parse()
