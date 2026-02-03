# Bolt's Journal - Critical Learnings

## 2025-05-14 - Consolidating I/O calls and bypassing util.format
**Learning:** Multiple synchronous `console.log` calls result in multiple `write` system calls. Consolidating them into a single string with newlines reduces the number of syscalls. Furthermore, using `process.stdout.write` directly avoids the overhead of `util.format` which `console.log` uses internally.
**Action:** Always prefer consolidating adjacent output calls into a single call and use `process.stdout.write` for raw string output in performance-critical CLI paths.

## 2025-05-14 - Avoiding array slicing for arguments
**Learning:** `process.argv.slice(2)` creates a new array. For extremely simple CLI tools, accessing `process.argv` directly by index avoids this allocation.
**Action:** Use direct index access on `process.argv` if argument parsing logic is simple.
