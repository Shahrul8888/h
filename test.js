const { execFile } = require('child_process');
const assert = require('assert').strict;
const path = require('path');

const indexPath = path.resolve(__dirname, 'index.js');

function runTest(args, expectedOutput, label) {
  execFile('node', [indexPath, ...args], (error, stdout, stderr) => {
    if (error) {
      console.error(`exec error for ${label}: ${error}`);
      process.exit(1);
    }
    try {
      assert.equal(stdout, expectedOutput);
      console.log(`Test for ${label} passed.`);
    } catch (err) {
      console.error(`Assertion failed for ${label}:`);
      console.error(`Expected: ${JSON.stringify(expectedOutput)}`);
      console.error(`Actual:   ${JSON.stringify(stdout)}`);
      process.exit(1);
    }
  });
}

runTest(['remote', 'list', '--repo'], 'repo1\nrepo2\n', '--repo');
runTest(['remote', 'list', '--session'], 'session1\nsession2\n', '--session');
