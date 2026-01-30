#!/usr/bin/env node

/**
 * ⚡ Bolt Optimization:
 * - Direct process.argv access to avoid array slicing overhead.
 * - process.stdout.write for faster output and fewer syscalls.
 */

const argv = process.argv;

if (argv.length !== 5) {
  process.stdout.write('Usage: jules remote list [--repo|--session]\n');
  process.exit(0);
}

const [, , command, subcommand, flag] = argv;

if (command === 'remote' && subcommand === 'list') {
  if (flag === '--repo') {
    process.stdout.write('repo1\nrepo2\n');
  } else if (flag === '--session') {
    process.stdout.write('session1\nsession2\n');
  } else {
    process.stdout.write('Invalid flag. Use --repo or --session.\n');
  }
} else {
  process.stdout.write('Usage: jules remote list [--repo|--session]\n');
}
