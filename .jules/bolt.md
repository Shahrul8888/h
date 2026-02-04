# Bolt's Performance Journal

## 2025-05-15 - [Initial CLI Optimization]
**Learning:** Node.js `console.log` and `process.argv.slice()` introduce small but measurable overhead in CLI tools. For high-performance CLI output, bypassing the stream machinery with `fs.writeSync` and using pre-encoded buffers is more efficient.
**Action:** Use `fs.writeSync(1, ...)` with pre-encoded `Buffer` constants and direct `process.argv` access.
**Measured Impact:** Improved average execution time from ~45.8ms to ~39.7ms (~13.4% faster) on a simple "remote list" command.
