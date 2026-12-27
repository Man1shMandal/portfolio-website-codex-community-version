# Codex community meetup workspace

This repository is an isolated copy of the portfolio site at the live `main`
branch head (`b920a3b`, `Hero walls: one direction, journey order`). The meetup
work starts on the `codex-community-meetup` branch. The original portfolio
repository is untouched.

## Start the demo

The site is a static page. Open `index.html` in a browser, or serve the folder
locally with:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Meetup change prompt

Ask Codex to add a small, polished “Currently building” card to the portfolio
that mentions the Codex community meetup. Match the existing visual style,
make it work on mobile, and keep the change limited to the homepage. Review the
diff, open the page locally, and commit the result on this branch.

## Snapshot details

- Base commit: `b920a3b`
- Branch: `codex-community-meetup`
- The page remains static and has no build step.
- Keep meetup changes on this branch; do not push or deploy them from this copy.
