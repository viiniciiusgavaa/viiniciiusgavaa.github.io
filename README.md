# viiniciiusgavaa.github.io

Personal site of **Vinicius Gava** — AI Automation Engineer: AI agents, automation and LLM evals.

🔗 **Live:** https://viiniciiusgavaa.github.io

## What's inside

English and Portuguese (EN/PT toggle in the menu; the choice is remembered).

- **Light and dark themes** — follows the system setting; the button in the menu changes it and the choice is remembered.
- **Work** — each project opens with its result. Click a card to open the interactive version: HostMind (AI guest-messaging agent, n8n + LangChain + RAG), LostCheck (missing-package pipeline) and one map reused for three businesses (fictional data).
- **How I work** — fix the process first, then automate it, and add AI only where it decides.
- **Journey** — experience, education and toolbox.
- **AI, demystified** — a LinkedIn series that explains AI in plain words.
- **Contact** — with a preview of my personal agent (under construction).

## How it's built

Plain static HTML, CSS and JavaScript, served by GitHub Pages. No build step, no backend, no tracking.

- `index.html` — page shell and the component templates (`<template id="tpl-...">`)
- `js/dc-lite.js` — a ~150-line template runtime: `{{holes}}`, loops (`<sc-for>`), conditions (`<sc-if>`), child components and `setState`
- `js/components.js` — the page and the three maps as small components
- `js/theme.js` — sets the light or dark theme before the first paint
- `css/site.css` — styles; both themes are CSS variables at the top of the file

### Security

- Content-Security-Policy: scripts only from this site; fonts self-hosted; no forms, no external connections
- Values are written with `textContent` / `setAttribute`, never `innerHTML`
- No API keys, secrets or personal data beyond public contact links

Run locally: `python3 -m http.server` and open http://localhost:8000.
