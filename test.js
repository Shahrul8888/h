const { exec } = require('child_process');
const assert = require('assert').strict;

exec('jules remote list --repo', (error, stdout, stderr) => {
  if (error) {
    console.error(`exec error: ${error}`);
    return;
  }
  assert.equal(stdout, 'repo1\nrepo2\n');
  console.log('Test for --repo passed.');
});

exec('jules remote list --session', (error, stdout, stderr) => {
  if (error) {
    console.error(`exec error: ${error}`);
    return;
  }
  assert.equal(stdout, 'session1\nsession2\n');
  console.log('Test for --session passed.');
});
