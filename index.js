#!/usr/bin/env node
const fs = require('fs');

/**
 * BOLT OPTIMIZATION:
 * 1. Pre-encoded Buffer constants bypass runtime UTF-8 encoding overhead.
 * 2. fs.writeSync(1, ...) bypasses Node.js stream machinery (WritableStream) for faster output.
 * 3. Lookup object (MAP) provides O(1) matching for flags.
 * 4. Direct process.argv access avoids memory allocation from slice().
 */

const REPO_LIST = Buffer.from('repo1\nrepo2\n');
const SESSION_LIST = Buffer.from('session1\nsession2\n');
const INVALID_FLAG = Buffer.from('Invalid flag. Use --repo or --session.\n');
const USAGE = Buffer.from('Usage: jules remote list [--repo|--session]\n');

const COMMAND_MAP = {
  '--repo': REPO_LIST,
  '--session': SESSION_LIST
};

// Use direct indices to avoid process.argv.slice(2)
if (process.argv.length === 5 && process.argv[2] === 'remote' && process.argv[3] === 'list') {
  const output = COMMAND_MAP[process.argv[4]];
  if (output) {
    fs.writeSync(1, output);
  } else {
    fs.writeSync(1, INVALID_FLAG);
  }
} else {
  fs.writeSync(1, USAGE);
}
