# Images for each moment

Status (10 Dec 2026): abb.svg, ieee.svg, hackerrank.svg, claude-hackathon.svg (brand marks from simple-icons, official colours),
itu.png, iisc.png, bmsce.png (crest), dot.png (Sanchar Saathi mark, no State Emblem) are in. Still missing: mednxt, gradient, pentagram.
An official SVG/PNG from a press kit can replace any of these — keep the file name.

Drop each file in with exactly this name. SVG is best; PNG also works for logos.
Until a file exists, the site shows a neutral monogram tile in its place.

## assets/logos/  (official logo files only — download from each organisation's brand/press page)
| File            | Moment                                   | Where to get it |
|-----------------|------------------------------------------|-----------------|
| abb.svg         | AI Engineering Intern, ABB India         | ABB brand / media page |
| itu.svg         | ITU Generation Connect Youth Envoy       | ITU / Generation Connect media kit |
| dot.svg         | Sanchar Mitra, Dept. of Telecom          | DoT or Sanchar Saathi logo — see note below |
| iisc.svg        | IISc EE Summer School                    | IISc website |
| bmsce.svg       | BMS College of Engineering               | BMSCE website |
| ieee.svg        | Technical Lead, IEEE BMSCE               | IEEE brand site (student-branch logo) |
| hackerrank.svg  | HackerRank Orchestrated hackathon        | HackerRank press kit |
| claude-hackathon.svg | Claude Hackathon, Bengaluru         | Event's own badge/logo |
| mednxt.png      | MEDNXT hackathon                         | Organisers (Cortechs & Big Foundation) |
| gradient.png    | Gradient AI Week                         | Gradient Club, BMSCE |
| pentagram.png   | Digital Digits                           | Pentagram Society, BMSCE |

Note on DoT: do not use the State Emblem of India (the Lion Capital). Its use is
restricted by the State Emblem of India (Prohibition of Improper Use) Act, 2005.
Use the Sanchar Saathi / DoT programme logo instead, or leave the monogram.

## assets/photos/  (your own photos, .jpg — they cover the logo tile when present)
- claude-hackathon.jpg   team / stage photo from the win

## assets/shots/  (screenshots, .jpg)
- circuit-rachna.jpg     the app or a waveform plot
- tinyml.jpg             the board / a signal plot

## assets/places/  (openly licensed venue photos behind the big moment cards — .jpg + .webp)
Set per moment with pl:{f,c,u,pos} in POSTS. The credit link is shown on the card; keep it.
| File  | Photo | Credit / licence |
|-------|-------|------------------|
| itu   | ITU headquarters, Geneva | ITU/I. Wood, CC BY 2.0 — commons.wikimedia.org/wiki/File:International_Telecommunication_Union_(ITU),_Geneva,_Switzerland.jpg |
| iisc  | IISc Main Building | Sayantan Mondal, CC BY-SA 4.0 — commons.wikimedia.org/wiki/File:Main_Building,_Indian_Institute_of_Science,_Bangalore,_Karnataka,_India_(2017).jpg |
| bmsce | BMSCE PG Block | Sujaybagi, public domain — commons.wikimedia.org/wiki/File:BMSCE_Pg_Block.jpg |
Your own photo in assets/photos/<name>.jpg (set m.photo) covers the venue photo. Best next additions:
your ITU envoy photo, Claude Hackathon stage photo, ABB office/team photo, IISc summer school group photo.

## v2 (10 Dec 2026) — image-led moments
Big moments now use one of three media kinds in POSTS (m.k):
- 'ed'    full-bleed image + small caption (logo chip, title, role). Used for Critical FAIR (assets/work), Sunaina (assets/work), IISc and BMSCE (assets/places, with credit).
- 'plate' white brand plate: ABB (large vector logo), HackerRank (logo + 215 of 4,000+), DoT (State Emblem + typeset DoT name + Sanchar Saathi mark, see GOV).
- 'quote' the DoT India post announcing the ITU selection (assets/photos/itu-announcement.*, cropped from ITUGYCE30/dottweet.png).
New files:
- assets/me/shoot/*-1600|800.webp  from Desktop/ManishPhotos (ARY06061/76/77/79/108/113/123), EXIF stripped, light violet-shadow grade.
- assets/tiles/*.webp  480px versions for the hero walls (36 unique tiles, dealt so no tile repeats across columns/rows).
- assets/logos/emblem.png  State Emblem of India (Commons, public domain), transparent.
Note: use of the State Emblem is regulated by the State Emblem of India (Prohibition of Improper Use) Act, 2005; it is shown here at Manish's request to identify his DoT internship.
