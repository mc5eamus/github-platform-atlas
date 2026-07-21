---
agent: agent
description: Validate content and rebuild the standalone browser preview
---

Run the complete validation and build workflow for this repository.

1. Run `npm run check`.
2. Confirm that `dist/index.html` exists and contains embedded card and tour data.
3. Check that it does not depend on runtime network requests.
4. Summarize card counts, tour counts, warnings, and any failure that needs attention.

Do not hand-edit generated output.
