import { Command } from 'commander'
import { scanFile } from '../scanners/fileScanner.js'
import { toMarkdown } from '../reporting/markdown.js'

const program = new Command()

program
  .requiredOption('-t, --target <path>')
  .option('--format <format>', 'markdown or json', 'markdown')
  .action(async ({ target, format }) => {
    const findings = await scanFile(target)
    if (format === 'json') {
      console.log(JSON.stringify({ findings }, null, 2))
      return
    }

    console.log(toMarkdown(findings))
  })

program.parse()
