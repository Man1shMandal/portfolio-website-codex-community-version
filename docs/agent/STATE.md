# Portfolio state

2026-10-07: Changed the homepage Try Oreo link from GitHub to
https://oreo.manish.engineer. Deployed the static portfolio to existing Vercel
project manish.engineer (prj_YPJykV5nyYB9Hkb2IaUW8P0liIWQ).
Production deployment dpl_4j3wUVWxB1dY6Xs81jTzQD1kVh3A is READY.
Fetched https://www.manish.engineer and verified the new link in served HTML.
Added explicit static vercel.json and ignored local Vercel/environment files.
Initial deploy inherited another project's config and failed; explicit portfolio
config corrected it. No remaining work for this link change.

2026-10-22: Updated the homepage and README to describe Oreo as a learning
project: a chat interface powered by AI agents, exploring reasoning, tools,
memory, and agent coordination on top of existing language models.

2026-11-03: Committed and pushed the Connect with me section (3c10130): Email
(mailto + copy-to-clipboard toast), GitHub, LinkedIn, Instagram. Links match the
resume. Vercel auto-deployed from the push and www.manish.engineer serves it.
The user asked to preview before pushing, but the request arrived after the push.

2026-11-03 (later, uncommitted): Tab title now "Who is Manish?". Added the user's
photo (assets/manish-mountains.jpg, resized from
Desktop originals, no GPS data). Rebuilt as a one-screen layout with no scroll:
wide screens have photos stacked left and text right; tall screens have photos
side by side on top. Later: eye photo removed at user request; only the mountain photo is used. Checked 8 viewports (1920x1080 to 800x500, 500 wide):
no overflow at any of them.
Next: user previews locally; push only after explicit OK.

2026-11-03 (redesign, uncommitted): Rebuilt index.html as a fixed composition
that scales as one piece: 1440x900 on wide screens, 390x844 when aspect < 4/5.
Every size is N * --u, where --u = min(vw/W, svh/H).
Animations: scan-line photo reveal, letter-by-letter focus-in on the name,
decoding labels, a canvas dot field that reacts to the cursor and ripples on
click, 3D photo tilt with sheen, magnetic buttons, live Bengaluru clock.
Respects prefers-reduced-motion. Photo re-exported at full 2160px.
Verified in real-time Chrome via CDP at 1440x900, 1920x1080, 1024x768,
844x390, 390x844 and 375x667: no overflow, text fully revealed.
Headless --screenshot catches the intro mid-animation, so use CDP to check.
Pushed as 0980a49 with user approval. Vercel deployed it; live site checked at 1440x900. Links checked: GitHub, Instagram, Oreo (200); LinkedIn blocks bots (999, then sign-in page), so the user should click it to confirm.

2026-11-04: Replaced index.html with the v2 redesign (dark violet theme, 3D photo hero with
moving walls of work, fixed year rail, Twitter-style journey feed from birth 22 Jan 2004,
side panel). All content lives in one CONTENT block in the script. Per-moment logo slots load
assets/logos/<name>.svg|png with monogram fallback (see assets/IMAGES.md). Résumé regenerated
as ManishResume.pdf (one page, embedded Inter, HackerRank Orchestrated 215/~4,000 added).
Pushed with user approval.
