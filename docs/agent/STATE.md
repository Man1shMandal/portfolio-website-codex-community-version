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

2026-11-23: Reviewed the live site (desktop + phone) and scanned all builds in
~/Desktop/PROJECTS and GitHub. No code changed. Agreed direction (pending user
OK): recruiter-first homepage (calm hero, status line "open to AI internships now,
full-time from 2027", 3 proof chips), 4 case studies (Critical Fair = Claude
Hackathon win, Ghost Data audit = HackerRank Orchestrate, Sunaina = agentic TinyML
inspection, Paytm AI Saathi), a "more builds" grid, experience + wins lists, the
journey feed moved to /journey, og:image, content rendered without JS.
Open questions: Saathi event/result; OK to show team photos/names from Critical
Fair; ABB APEX stays text-only (internal material). Next: draft case-study copy.

2026-11-23 (later): Drafted 4 case studies in content/work/ (critical-fair,
ghost-data-audit, sunaina, paytm-ai-saathi) from each repo's README/docs/eval
reports. Items marked [CHECK]/[NEED] await user confirmation. Not committed.
Found: site says Critical Fair used "Claude Opus 5.5", code uses claude-opus-5.
Next: user checks facts, then build homepage + /work pages + /journey.

2026-11-23 (mockup): Built a visual mockup in preview/ (index.html, style.css,
work/critical-fair.html) using real screenshots copied+compressed into
assets/work/. Live index.html untouched. Served locally with
`python3 -m http.server 4321` (preview/ at http://localhost:4321/preview/).
Checked at 1440x900 and 375x812, no horizontal overflow. Not committed.
Other 3 case pages and /journey not built yet; card links point to "#".

2026-11-23 (full preview): preview/ now has all pages: index, journey, and
work/{critical-fair,ghost-data-audit,sunaina,paytm-ai-saathi}.html, all linked.
Every local link/image resolves; no horizontal overflow at 375px on any page;
desktop checked at 1440x900. Live index.html still untouched; nothing committed.
Still unconfirmed (shown on pages as written): roles per project, Opus 5 vs 5.5
for Critical Fair, Saathi event/result, Sunaina start date (assumed Aug 2026).
Next: user confirms facts → move preview/ to site root, add og:image, commit,
push after explicit OK.

2026-12-01: Added a "Something new is being built" WIP overlay at the end of
index.html (self-contained block marked "WIP OVERLAY", delete it when the new
site ships). Blurred glass over the live site, fake build ticker, Download
résumé + Email (copies address) + LinkedIn/GitHub/Instagram, and a "Peek at the
work in progress" button that hides it for the browser session. Added
api/notify.js (Vercel function): résumé downloads, connect clicks and peeks on
any page link send a phone push via ntfy.sh to the topic in env var NTFY_TOPIC
(city/country from Vercel headers, device type, referrer; no IP). Without
NTFY_TOPIC it silently does nothing. Checked locally at desktop and 375x812:
overlay renders, page is inert behind it, peek works, beacons fire (501 locally
because python http.server has no /api). Not committed or pushed.
Same day, redesign at user request ("should not look vibe coded"): overlay is now
an editorial poster, not a glass card. Instrument Serif headline "Pardon the dust,
something new is coming." with a hand-drawn underline, mono top bar with live IST
clock, film grain, warm-black veil (blur lives on .veil, not #wip, so the oversized
grain layer doesn't make the overlay scroll). Solid off-white résumé button, text
links for Email/LinkedIn/GitHub/Instagram, "Wander the old site anyway" in the footer.
Checked at 1440x900 and 375x812: no scroll, no horizontal overflow.
Added the user's demo photo (assets/demo-day.jpg, 1600px, no GPS/camera
metadata; shows three other people) as a taped print, top right on desktop, above
the headline on phones; greyscale, colour on hover; caption "Fig. 1 — Mid-demo /
Bengaluru". Hidden on short desktop screens (<700px tall). Checked 1440x900,
1024x768 (no overlap with headline or buttons) and 375x812 (overlay scrolls a little).
Replaced again (user: "simple, like something is being built behind"): the live
site stays visible and moving under a fine diagonal construction-net pattern
(.net, 2px blur), with one plain paper notice bottom-left: "This site is being
rebuilt.", a ruled list (Résumé PDF, Email, LinkedIn, GitHub, Instagram) and "Look
around anyway". One typeface (Inter Tight), no accent colour, no photo.
Then rebuilt as a centred profile card over the net (user: corner card looked
primitive; also wants plain "Resume", never "Résumé"). Left: demo photo full-height.
Badge removed (user disliked it): "Site under construction" is plain text in the
panel's top line, plus a 5px yellow/black hazard stripe on the card's top edge. Right: manish.engineer +
live Bengaluru time, name, intro "Electronics engineer by degree, AI builder by obsession."
(user retired the "I build AI agents…" line),
3 fact rows (Won / Interned / Selected: ITU Youth Envoy; user asked not to name Oreo), black pill "Download resume" + "Email"
(copies address), LinkedIn/GitHub/Instagram icons, "Enter anyway". Stacks on
phones (<820px). Overlay classes all prefixed w* to avoid site CSS leaks.
Checked 1440x900, 1024x700, 375x812: no scroll or overflow.
Latest (user: drop the stats row, "intro does the work", must look like an overlay
with something being built behind): floating opaque panel (max 1000px, radius 18)
over the live site, which is greyed and dimmed (.wveil), with a faint grid and an SVG
layer (#wip-w) that traces the real site's element boxes in waves: rect stroke
draw-in, some X placeholders, "tag W×H" labels, then fades and repeats. Panel: name +
live time, intro "Electronics engineer by degree. I believe AI is the most important
technology of our time, and I want to build something meaningful with it. Winner of
the Claude Hackathon in Bengaluru, AI engineering intern at ABB, and representing
India at the UN's ITU until 2030." (hover details on the three names), Download
resume / Email / icons, footer "New site in progress"; photo on the right (on top on
phones). No way into the old site. Checked 1440x900 and the 634px pane; no console errors.
Final polish: intro has no bold, one colour; ITU line now "representing India at
the UN's ITU in Geneva, Switzerland, until 2030". Footer is a casual line: "Still
building the new site. It's going to tell the whole story, soon." (no blinking dot).
Cool factor for mouse users: panel tilts up to 3deg toward the cursor with a soft
sheen, and a brighter grid spotlight follows the cursor over the background.
Checked 1440x900, 375x812 (fits, no overflow); no console errors.
Then: name is a large two-tone heading ("Manish" white, "Kumar Mandal" grey) with
the Bengaluru time under it; intro base text dimmer with "Electronics engineer" and
"AI is the most important technology" in white 500; footer line now "Tearing this
site down to build it right. The full story lands soon." Checked 1440x900 and 375x812.
Then: intro split into two paragraphs: belief ("Electronics engineer by degree. I
think AI is the most important technology of our time, and I want to build something
meaningful with it.") and proof ("Won the Claude Hackathon in Bengaluru. AI engineering
intern at ABB. One of India's Youth Envoys to the UN's ITU in Geneva, 2026–30.").
Footer (user's words): "Still working on the website. The full version is out by the
end of the month." Update or remove it after December 2026. Phones (<860px): compact
bottom sheet (5:2 photo strip, smaller type, 10px margin), about 65% of a 375x812 screen,
so the build effect shows above it. Checked 1440x900 and 375x812.
Then: "AI is the most valuable technology"; ABB in past tense ("Interned as an AI
engineer at ABB.", internship is over); footer is just "Still working on the website."
Background and intro sequence (user: background felt fake; wanted a cool loading
sequence): wireframes/labels/grid removed. The live site now sits dark and grey
(.wveil, masked) and three slow "work lights" (plus one on the cursor) drift over it,
cutting soft holes in the veil so the real site shows in colour, with a faint warm
glow (.wlamps). Opening sequence about 2.6s: black screen, a 1px line of light draws
across, panel opens from it vertically (clip-path), photo wipes in from dark, name
letters rise and unblur, then intro, buttons and footer; black fades to reveal the
lights. Any click or key in the first 3s skips it; reduced motion shows the end state.
Note: the in-app Browser pane throttles animations, so check timing in a real browser.
Next: user picks an ntfy topic, sets NTFY_TOPIC in Vercel, then push.

2026-12-01 (deploy): Pushed fea9bfc to main with user approval. Vercel deployed it;
www.manish.engineer serves the overlay (200), assets/demo-day.jpg and the resume PDF
load, and POST /api/notify returns 204 (function live, NTFY_TOPIC not set yet, so no
alerts are sent). Remaining: user sets NTFY_TOPIC in Vercel and subscribes in the ntfy
app; remove the WIP OVERLAY block in index.html when the new site ships.
NTFY_TOPIC was added in the Vercel dashboard by the user (value kept out of the repo;
it lives only in Vercel and the user's ntfy app). Redeployed by pushing this note.
Resume replaced with the user's new one-page PDF (from Desktop, Manish_Kumar_Mandal_Resume.pdf)
at ManishResume.pdf; links now ?v=2026-12-01. While the overlay is up, the old hero
centre card is hidden (it peeked out above the panel as a grey ghost card, esp. on phones).

2026-12-02 (alerts live): The earlier dashboard save never reached this project (env ls
was empty). Logged in with the Vercel CLI and added NTFY_TOPIC for production, preview
and development. Deployed production from a clean `git archive HEAD` copy, because a
plain `vercel --prod` from the working folder uploads untracked files (the video,
preview/, .claude/). Checked: bogus event -> 400, test "resume" event -> ntfy got the
message. The alert label now says "Resume" (the header strips non-ASCII, so "Résumé"
showed as "Rsum"). Deploy future changes by pushing to main, not with `vercel` from here.

2026-12-02 (overlay polish): Tab title is now "Hey" with a waving-hand icon (og:title still
has the full name). On wide screens JS sizes the photo column to ~4:3 of the panel height
so the whole group is in frame; the stacked phone photo is 2:1. Added a layout for phones
held sideways (two columns, compact). Touch screens get motion: idle sway, lean toward the
finger, and device tilt where the browser allows it without a permission prompt. The intro
stays two paragraphs with a larger lead, a shorter line length and more line spacing.
Checked at 1280x800, 844x390 and 375x812 in the pane; no JS errors.
Later: the Email button is replaced by a visible address line (mail icon, mailto link,
small Copy button that copies and sends the email alert). On upright phones the old site
slowly scrolls behind the overlay (about 45px/s, pausing at each end) and the year rail
sits at the bottom above the veil, styled like the desktop rail laid sideways (plain bold years,
current one larger, fill line underneath, soft dark fade behind; no pill) (crisp, not dimmed, fades in after the intro, with room
reserved below the panel); the veil is a little lighter there.
Later: on phones the panel is centred (not a bottom sheet) and tilts with the phone's gyro
(counter-rotates up to 6deg, smoothed, baseline slowly re-centres to how it's held). iPhones
ask for motion access on the first tap (iOS requires it); until then it sways on its own.
Gyro mapping was checked with simulated events in the pane, not on a real phone.
Later: no favicon at all (link removed); the tab shows the "Hey" title and the browser's own default icon. Tapping the site behind the
overlay (after the intro) ripples at the tap, shakes the panel and swaps the footer line
for one of six cheeky lines for ~2.6s, then back to "Still working on the website."
