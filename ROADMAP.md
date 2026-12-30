# Homebrew Den roadmap

Suggested order. Each item fits in a separate pull request.

- [x] **1. Show Mac requirements before installation.** Read the existing platform constraints from the Ruby files. Display Apple Silicon for IconWolf and macOS Tahoe or later for WolfWave on their package pages. Test both pages.
- [x] **2. Fetch release history once per repository per build.** Share the result between the catalog and detail pages. Count requests in a test and verify a failed request can be retried.
- [x] **3. Make search easier to test.** Check keyboard navigation in a browser. Open search with Cmd+K, select a result with the arrow keys and confirm Escape returns focus to the original control.
