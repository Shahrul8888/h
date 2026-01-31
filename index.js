#!/usr/bin/env node

/**
 * ⚡ Bolt Optimization:
 * - Direct process.argv access to avoid array slicing overhead.
 * - process.stdout.write for faster output and fewer syscalls.
 */

const argv = process.argv;

if (argv.length === 5 && argv[2] === 'remote' && argv[3] === 'list') {
  const flag = argv[4];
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
