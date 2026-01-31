## 2025-01-31 - CLI Startup Optimization
**Learning:** In a minimal Node.js CLI tool, reducing syscalls by combining stdout writes and avoiding array slicing of process.argv provides a measurable efficiency boost.
**Action:** Applied direct argv access and combined stdout writes.
