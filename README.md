# Portfolio Website — Codex Community Version

A demo-first portfolio studio built for the Codex Community event. It explores a practical idea: turn a work update into a considered portfolio story, review it, and publish it without editing the site’s source.

The prototype uses Manish’s existing portfolio and project history as sample content. It opens directly into the interactive walkthrough.

## Screenshots

**Demo on desktop**

![Portfolio Studio demo on desktop](screenshots/portfolio-demo-desktop.jpg)

**Generated draft and publish preview**

![Editable portfolio draft on desktop](screenshots/portfolio-draft-desktop.jpg)

**Demo on mobile**

![Portfolio Studio demo on a mobile screen](screenshots/portfolio-demo-mobile.jpg)

## Walkthrough

1. Start with the existing Critical FAIR project story.
2. Create a portfolio draft from the sample.
3. Edit the headline or story and see the preview update as you type.
4. Publish the preview inside the demo.

Closing the demo reveals the portfolio. Use **View portfolio demo** on the portfolio page to reopen it.

## Owner editor

The owner editor is hidden from the public controls. Open it with `Ctrl+Shift+E` on Windows/Linux or `⌘+Shift+E` on Mac, then enter the demo password `build2026`.

The editor can update profile details, add posts, edit timeline stories, and hide or restore timeline entries. Edits are stored in this browser’s local storage.

## Run locally

Open `index.html` directly, or start a local server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

The site has no build step or external runtime dependencies and can be served by static hosting such as GitHub Pages.

## Prototype scope

- The LinkedIn-to-portfolio flow is simulated with a real story from the existing site.
- The demo publish action does not update a live portfolio.
- The owner password gate is client-side and is not real authentication.
- Owner edits stay in the current browser; there is no shared database or sync service.
