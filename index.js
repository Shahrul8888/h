#!/usr/bin/env node

const args = process.argv.slice(2);

if (args.length === 3 && args[0] === 'remote' && args[1] === 'list') {
  if (args[2] === '--repo') {
    console.log('repo1');
    console.log('repo2');
  } else if (args[2] === '--session') {
    console.log('session1');
    console.log('session2');
  } else {
    console.log('Invalid flag. Use --repo or --session.');
  }
} else {
  console.log('Usage: jules remote list [--repo|--session]');
}
