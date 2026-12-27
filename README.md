# Portfolio Studio — Codex Community Meetup

An event prototype for a portfolio that can turn work updates into polished portfolio stories. It uses the real Manish.engineer site and its existing stories as sample data, and opens directly into the interactive demo.

## Demo

The walkthrough starts with the Critical FAIR story, creates an editable portfolio draft, and simulates publishing inside the demo. Close the demo to explore the portfolio. The owner editor can update profile fields, add posts, edit timeline stories, and hide or restore entries.

## Run locally

Open `index.html` directly or run:

```sh
python3 -m http.server 8000
```

The page is dependency-free and works on static hosting, including GitHub Pages.

## Owner editor

The owner editor is hidden from public controls. Open it with `Ctrl+Shift+E` (Windows/Linux) or `⌘+Shift+E` (Mac); the demo password is `build2026`. Edits stay in browser local storage. This client-side password gate is for the demo only.

## Scope

The LinkedIn connection and live publishing are represented by the walkthrough. This event prototype does not connect to LinkedIn or publish to a live portfolio backend.
