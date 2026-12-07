# viiniciiusgavaa.github.io

Personal site of **Vinicius Gava** — AI Implementation Engineer: RAG agents, AI automation and LLM evals.

🔗 **Live:** https://viiniciiusgavaa.github.io

## What's inside

English and Portuguese (EN/PT toggle in the menu; the choice is remembered).

- **Intro** — "I still lead a team. Some of them are AI agents." 10 years leading 24/7 operations, now building AI agents with a person in the loop.
- **01 · Interactive map** — one map component reused for three businesses (hospitality, sales, operations). All map data is fictional.
- **02 · Behind the map** — HostMind (AI guest-messaging agent, n8n + LangChain + RAG) and LostCheck (missing-package pipeline, −90% misclassified).
- **03 · AI, demystified** — a weekly LinkedIn series that explains AI agents in plain words.
- **04 · Journey** — Master Vacation Homes, Social Solutions, Cainiao, Mercado Livre and Autoglass, plus education and toolbox.
- **05 · Contact** — with a preview of my personal agent (under construction).

## How it's built

Plain static HTML, CSS and JavaScript, served by GitHub Pages. No build step, no backend, no tracking.

- `index.html` — page shell and the component templates (`<template id="tpl-...">`)
- `js/dc-lite.js` — a ~150-line template runtime: `{{holes}}`, loops (`<sc-for>`), conditions (`<sc-if>`), child components and `setState`
- `js/components.js` — the page and the three maps as small components
- `css/site.css` — styles (palette "Glacier Blue": navy #071533 / #0A1F44 / #0D3E7C with blue #1579E6 and #5BAFF9)

### Security

- Content-Security-Policy: scripts only from this site; fonts only from Google Fonts; no forms, no external connections
- Values are written with `textContent` / `setAttribute`, never `innerHTML`
- No API keys, secrets or personal data beyond public contact links

Run locally: `python3 -m http.server` and open http://localhost:8000.
