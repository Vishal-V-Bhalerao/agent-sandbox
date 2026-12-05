import { tool } from 'ai';
import { z } from 'zod';
import shell from 'shelljs';

export const runCommand = tool({
  name: 'shell',
  description: `Execute shell commands and return it's output. Use this for sytem operations, running scripts, or interaction with OS`,
  inputSchema: z.object({
    command: z.string().describe('The shell command to execute'),
  }),
  async execute({ command }) {
    const result = await shell.exec(command, { silent: true });
    let output = "";
    if(result.stdout) {
      output = result.stdout;
    }
    if(result.stderr) {
      output += result.stderr;
    }
    if (result.code !== 0) {
      return `Error executing command: ${result.code}\n${output}`;
    }
    return output || "Command executed successfully with no output.";
  },
});

