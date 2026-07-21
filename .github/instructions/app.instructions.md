---
applyTo: "{src,scripts}/**/*"
---

# Application-specific instructions

- Build from Node.js using the scripts already present; avoid a framework unless scale justifies it.
- Keep all runtime content inside the generated HTML so it works from `file://`.
- Never introduce runtime calls to GitHub Docs or other external services.
- Preserve semantic HTML, visible focus states, and keyboard-operable controls.
- Treat frontmatter as data and Markdown bodies as untrusted content.
- Update validation whenever the content contract changes.
- Run `npm run check` and inspect the generated `dist/index.html` after changes.
