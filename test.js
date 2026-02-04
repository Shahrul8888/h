const { execFile } = require('child_process');
const assert = require('assert').strict;
const path = require('path');

/**
 * BOLT OPTIMIZATION:
 * Use execFile instead of exec to avoid the overhead of spawning a shell.
 * Invoke node directly with the script path for better reliability.
 */

const scriptPath = path.resolve(__dirname, 'index.js');

let testsRun = 0;
const totalTests = 2;

function checkDone() {
  testsRun++;
  if (testsRun === totalTests) {
    console.log('All tests passed.');
  }
}

execFile(process.execPath, [scriptPath, 'remote', 'list', '--repo'], (error, stdout, stderr) => {
  if (error) {
    console.error(`exec error: ${error}`);
    process.exit(1);
  }
  assert.equal(stdout, 'repo1\nrepo2\n');
  console.log('Test for --repo passed.');
  checkDone();
});

execFile(process.execPath, [scriptPath, 'remote', 'list', '--session'], (error, stdout, stderr) => {
  if (error) {
    console.error(`exec error: ${error}`);
    process.exit(1);
  }
  assert.equal(stdout, 'session1\nsession2\n');
  console.log('Test for --session passed.');
  checkDone();
});
