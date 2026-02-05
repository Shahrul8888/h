const { execFile } = require('child_process');
const assert = require('assert').strict;
const path = require('path');

/**
 * BOLT OPTIMIZATION:
 * Using execFile instead of exec avoids the overhead of spawning a shell,
 * making the tests faster and more reliable.
 */

const jules = path.resolve(__dirname, 'index.js');

execFile(process.execPath, [jules, 'remote', 'list', '--repo'], (error, stdout, stderr) => {
  if (error) {
    console.error(`exec error: ${error}`);
    process.exit(1);
  }
  assert.equal(stdout, 'repo1\nrepo2\n');
  console.log('Test for --repo passed.');
});

execFile(process.execPath, [jules, 'remote', 'list', '--session'], (error, stdout, stderr) => {
  if (error) {
    console.error(`exec error: ${error}`);
    process.exit(1);
  }
  assert.equal(stdout, 'session1\nsession2\n');
  console.log('Test for --session passed.');
});
