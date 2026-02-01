#!/usr/bin/env node

/**
 * ⚡ Bolt Optimization:
 * - Consolidated multiple console.log calls into a single call with newline characters
 *   to reduce the number of synchronous I/O operations and syscalls.
 * - Replaced nested if/else with an early-return and switch statement for better
 *   readability and slight performance gain in branching.
 */

const args = process.argv.slice(2);

if (args.length !== 3 || args[0] !== 'remote' || args[1] !== 'list') {
  console.log('Usage: jules remote list [--repo|--session]');
  process.exit(0);
}

switch (args[2]) {
  case '--repo':
    console.log('repo1\nrepo2');
    break;
  case '--session':
    console.log('session1\nsession2');
    break;
  default:
    console.log('Invalid flag. Use --repo or --session.');
}
