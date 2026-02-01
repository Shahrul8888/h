## 2026-02-01 - Consolidated I/O in CLI
**Learning:** For simple CLI tools, reducing the number of console.log calls by combining strings with newlines reduces the number of synchronous syscalls, providing a measurable (though small) performance boost without sacrificing readability.
**Action:** Use single console.log calls with multi-line strings instead of multiple consecutive calls.
