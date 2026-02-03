# Bolt's Journal - Critical Learnings

## 2025-05-14 - Consolidating I/O calls and bypassing util.format
**Learning:** Multiple synchronous `console.log` calls result in multiple `write` system calls. Consolidating them into a single string with newlines reduces the number of syscalls. Furthermore, using `process.stdout.write` directly avoids the overhead of `util.format` which `console.log` uses internally.
**Action:** Always prefer consolidating adjacent output calls into a single call and use `process.stdout.write` for raw string output in performance-critical CLI paths.

## 2025-05-14 - Avoiding array slicing for arguments
**Learning:** `process.argv.slice(2)` creates a new array. For extremely simple CLI tools, accessing `process.argv` directly by index avoids this allocation.
**Action:** Use direct index access on `process.argv` if argument parsing logic is simple.

## 2026-02-03 - Bypassing process.stdout with fs.writeSync and pre-encoded Buffers
**Learning:** `process.stdout.write` involves the overhead of the Node.js stream machinery and runtime UTF-8 encoding of strings. Using `fs.writeSync(1, ...)` with pre-allocated `Buffer` objects at the top level bypasses these overheads, providing a significant performance boost (~10% in simple CLI tools) by reducing both JavaScript execution time and system call overhead.
**Action:** For high-performance, single-shot CLI tools, pre-encode constant outputs as Buffers and use `fs.writeSync(1, ...)` for output.
