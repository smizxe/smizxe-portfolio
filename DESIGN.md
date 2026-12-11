---
name: Yangai
description: A screenprinted street-festival flyer, fly-posted over older ones, for a Vietnamese web, app and AI studio.
colors:
  paper: "#F3EDE0"
  paper-deep: "#E7DDC8"
  card: "#FFFDF8"
  ink: "#111111"
  muted: "#4A443C"
  tangerine: "#FF6A00"
  magenta: "#EE1F8A"
  grape: "#7B57F0"
  grass: "#3EA83E"
  cobalt: "#1C7FE2"
  flame: "#F4451E"
  zest: "#C9E250"
  grass-deep: "#2E8A2E"
  error-ink: "#B32E0C"
  night-paper: "#16130F"
  night-paper-deep: "#221D17"
  night-card: "#221E19"
  night-muted: "#BEB4A3"
  brush-accent-night: "#3A7D1E"
  on-gouache-white: "#FFFFFF"
typography:
  display:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(3.6rem, 18.5vw, 14.5rem)"
    fontWeight: 900
    lineHeight: 0.82
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 5.4rem)"
    fontWeight: 900
    lineHeight: 1.34
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)"
    fontWeight: 900
    lineHeight: 1.34
    letterSpacing: "-0.02em"
  sticker:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(1rem, 1.8vw, 1.6rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(4.2rem, 8vw, 6.5rem)"
    fontWeight: 900
    lineHeight: 0.9
  note-year:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
  poster-ghost:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "9rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "32px"
  body-card:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "28px"
  small:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "24px"
  label:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 800
    letterSpacing: "0.02em"
  field-label:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
  tag:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    letterSpacing: "0.03em"
rounded:
  none: "0"
  sm: "4px"
  focus: "6px"
  DEFAULT: "8px"
  md: "12px"
  sticker: "14px"
  lg: "20px"
  full: "9999px"
spacing:
  shell-x-sm: "20px"
  shell-x-md: "40px"
  shell-x-lg: "56px"
  shell-max: "1440px"
  section-y: "80px"
  section-y-md: "112px"
  nav-height: "72px"
components:
  button-primary:
    backgroundColor: "{colors.zest}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "14px 24px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "14px 24px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  ticket-panel:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "14px"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-card}"
  sticker:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.sticker}"
    rounded: "{rounded.sticker}"
    padding: "8px 16px"
  tag:
    backgroundColor: "{colors.magenta}"
    textColor: "{colors.on-gouache-white}"
    typography: "{typography.tag}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  flyer-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "16px"
  tear-off-sheet:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "28px"
---

# Design System: Yangai

## Overview

**Creative North Star: "The Fly-Posted Festival Hoarding"**

The whole page is one wall of screenprinted street-fair flyers, each pasted over the one before. Cream riso paper, black ink and six flat gouache colours cover every field; nothing is a gradient, nothing is glass. Sections do not end at a rule, they end at a torn deckle edge where the next sheet of paper starts. Older posters show through at the margins: opaque torn strips of gouache, taped up and half buried, their giant words cut off by the frame. The density is deliberate: every inch is occupied, colour is spent letter by letter, and the only calm surface on the page is the white ticket panel that holds the brief form.

Everything is drawn in code as flat SVG and CSS: the cut-paper tube-house city, splashes, stars, hearts, scribbles, confetti, torn strips. Paper specks break through every ink fill (the riso speckle), so flats read as print rather than vector. Photography appears only as pasted content (project screenshots, the founder photo, client chat screenshots), each taped to the wall inside a white card. The art layer itself carries no photographs.

Motion is the motion of paper: letters flip up off the sheet, flyers settle into their resting tilt as they are pasted, stickers lean toward the cursor, the collage layers drift at different depths. A dark "night hoarding" theme swaps paper and ink while the gouache stays put; it is provisional and still awaiting the user's confirmation.

**Key Characteristics:**
- Cream riso paper and ink #111, six flat gouache fields, lime spent only on CTAs.
- One family, Be Vietnam Pro, at 900 in caps for every headline; diacritics always get room.
- Torn deckle edges between sections; torn paper strips behind list items.
- Every pasted thing sits at a small resting tilt (roughly -2.5deg to +1.8deg; old posters up to 6deg) and is held by tape.
- Soft ambient shadows only, as if paper lifts slightly off the wall.
- Speckled ink on large type on paper, and paper speckle over every gouache field.

## Colors

A cream-and-ink print palette with six saturated gouache flats that never change between themes, and one lime reserved for action.

### Primary
- **Tangerine Gouache** (tangerine): splash fields, service strip, timeline and process notes, testimonial bubble, the badge star. Carries ink text.
- **Festival Magenta** (magenta): the whole Contact field, hero splash, tag stickers, hearts; also the selection and caret colour. Carries ink text.
- **Grape Purple** (grape): the marquee band, the spinning badge, the APP service strip, testimonial bubble. The one flat that carries cream or white text. Also the focus ring.
- **Pure White** (on-gouache-white): text on the grape testimonial bubble, white-on-flat tag stickers (magenta, cobalt, grape) and selected text on the magenta selection. Never a surface; surfaces use card.
- **Field Green** (grass): the hero meadow, AI service strip, the form's sent check, timeline note. Carries ink text.
- **Poster Cobalt** (cobalt): process and timeline notes, testimonial bubble, sun and star shapes. Carries ink text.
- **Flame Red-Orange** (flame): the nav link hover, a project tag, the dark-theme error colour. Carries ink text.

### Secondary
- **Zest Lime** (zest): pill CTAs (nav "Gửi brief", form submits) and the hover fill on a flyer's "visit" chip. Its lime also inks the accent words in the brush-bar subline.

### Neutral
- **Riso Cream** (paper): the page and wall colour; also the colour of specks breaking through ink.
- **Older Poster** (paper-deep): the field behind the Work hoarding, the photo mat behind screenshots, and the scrollbar track.
- **Ticket White** (card): the ticket panel, flyer cards, tear-off sheet, photo mats, cream testimonial bubbles.
- **Print Ink** (ink): all text, 2-2.5px outlines, the sticker body, the night sections (Process, Footer).
- **Pencil Brown** (muted): body copy under headlines and on cards.
- **Grass Shade** (grass-deep): the bush ellipses in the city and the phone tab icon, where grass needs to read darker.
- **Error Ink** (error-ink): form error text and invalid-field placeholders in light theme (flame replaces it in dark).
- **Night Hoarding set** (night-paper, night-paper-deep, night-card, night-muted, brush-accent-night): the dark theme. Paper and ink swap (ink becomes riso cream), the brush bar turns cream with ink text, and the lime accent inside it drops to a deep green so it stays legible on cream. Provisional until the user confirms it.

### Named Rules
**The Gouache Never Changes Rule.** The six flats and zest are hard values, identical day and night. Only paper, paper-deep, card, ink, muted and line are theme tokens (stored as "R G B" triplets so alpha utilities work).

**The Lime Is Action Rule.** Zest appears only on action: pill CTAs, the brush-bar accent words, and the hover fill of a flyer card's visit link. It is never a field, a strip, a letter colour or a decoration.

**The Ink On Warm Flats Rule.** On gouache fields, strips and bubbles, text is ink #111; only grape carries cream or white. Small tag stickers may run white on magenta, cobalt and grape.

## Typography

**Display Font:** Be Vietnam Pro (with system-ui, sans-serif)
**Body Font:** Be Vietnam Pro (with system-ui, sans-serif)

**Character:** One family made for Vietnamese, from 400 body to 900 poster caps, so stacked diacritics (Ẩ, Ề, Ỗ) set cleanly at every size. The voice is ultra-bold, tightly tracked caps shouting over plain, comfortable body copy.

### Hierarchy
- **Display** (900, clamp(3.6rem, 18.5vw, 14.5rem), line-height 0.82, -0.035em): the YANGAI wordmark only, one gouache colour per letter in the order flame, grape, grass, cobalt, magenta, tangerine. The footer repeats it at clamp(4.6rem, 21vw, 19rem) in flat letter colours.
- **Headline** (900 caps, clamp(2.4rem, 6vw, 5.4rem) with per-section variation up to 5.8rem, line-height 1.34, -0.02em): section titles, set in riso ink on paper fields and flat ink or cream on coloured and night fields.
- **Title** (900 caps, clamp(1.6rem to 1.8rem, 2.4-3.2vw, 2.1rem to 2.8rem), line-height 1.34): project names, process steps, form and tear-sheet titles. Service strips run larger, clamp(2rem, 4.6vw, 4.2rem).
- **Sticker** (900 italic caps, clamp(1rem, 1.8vw, 1.6rem), line-height 1): die-cut stickers and speech bubbles only.
- **Numeral** (900 caps, clamp(4.2rem, 8vw, 6.5rem), line-height 0.9): the step number that heads each Process flyer, flat ink or grape.
- **Note year** (900 caps, 3rem, line-height 1): the year heading each Story timeline note.
- **Poster ghost** (900 caps, 9rem, line-height 1, ink at 20%): the oversized word on an old poster, cropped by the strip; mark-free Latin words only.
- **Body** (400-500, 17px / 32px, max 60ch): section intros. On cards and strips, 15-16px / 28px, max 52-62ch.
- **Small** (600-700, 14px / 24px): form alerts, the email line, footer copyright, fact chips from md.
- **Label** (800 caps, 15px, 0.02em): pills, nav links. Tear-off tabs run 13-15px at 0.04em set vertically.
- **Tag** (800, 12px, caps at 0.03em): tag stickers on flyer cards and the language switch.
- **Field label** (700, 13px, sentence case): form field labels on the ticket.

### Named Rules
**The Diacritic Headroom Rule.** Caps that may carry Vietnamese marks run at line-height 1.34, never tighter; at 1.2, Be Vietnam Pro 900's stacked marks still touch the line above. Tighter lines (the 0.82 wordmark, 0.8 footer wordmark, 0.9 step numerals, 1.0 note years and poster-ghost words) are allowed only on words and numerals with no stacked marks.

**The Riso Ink Rule.** Large ink type on paper fields uses the speckled riso fill: a flat colour (--c, default ink) with paper specks showing through, clipped to the text. The fill box is padded 0.42em above and 0.08em below, with equal negative margins, so stacked diacritics are painted without moving the layout.

**The Colour Per Letter Rule.** Gouache is spent letter by letter only on the YANGAI wordmark. Other headlines stay one colour.

## Layout

A centred shell (max 1440px; side padding 20px, 40px from md, 56px from lg) inside full-bleed coloured fields. Sections breathe 80px top and bottom, 112px from md (Services runs 128px). Grids are 12 columns, but items never sit square: flyers span 7/5 and 5/7 and 6/6 with staggered top offsets (40-64px), Story timeline notes sit on a 7-column grid spanning 4/3/3/4 with staggered offsets and tilts, service strips are nudged left and right by 3-10% of the width. The hero is a full-viewport collage plane (min-height 100svh) with the headline stack centred and the city filling both flanks; on phones the collage switches to a short street along the bottom. Nav is fixed at 72px. Breakpoints are Tailwind defaults (640, 768, 1024, 1280).

The section order is a run of paper fields separated by tears: cream hero, grape marquee band, cream Services, paper-deep Work hoarding, cream Story, ink-black night Process, cream Testimonials with a strip of client screenshots, magenta Contact, ink Footer.

## Elevation & Depth

Depth is paper on a wall. Fields are flat; pasted things (cards, the ticket, the tear sheet, stickers, pills) lift off the wall with soft ambient shadows that grow on hover as the paper is pulled forward. Layering is also carried by overlap: older posters behind, torn edges overlapping the field above, tape over card tops, and three parallax planes in the hero collage.

### Shadow Vocabulary
- **Tape** (`box-shadow: 0 1px 2px rgba(0,0,0,0.12)`): the masking tape strip; the one shadow in pure black rather than ink.
- **Pill** (`box-shadow: 0 3px 10px rgba(17,17,17,0.18)`, hover `0 8px 18px rgba(17,17,17,0.22)`): CTA pills.
- **Sticker** (`box-shadow: 0 4px 10px rgba(17,17,17,0.25)`): die-cut stickers.
- **Pasted card** (`box-shadow: 0 8px 22px rgba(17,17,17,0.16)`, hover `0 22px 40px rgba(17,17,17,0.24)`): project flyers.
- **Sheet** (`box-shadow: 0 10px 26px rgba(17,17,17,0.18)` to `0 12px 30px rgba(17,17,17,0.2)`): tear-off sheet, founder photo mat.
- **Ticket** (`box-shadow: 0 14px 34px rgba(17,17,17,0.22)`): the hero ticket panel, the highest thing on the wall. The contact form uses the same at 0.18.

### Named Rules
**The Paper Lift Rule.** Shadows are soft and blurred (ink #111 at 0.16-0.25; tape alone at black 0.12), never hard offsets. They belong to pasted paper, not to fields.

## Shapes

Hand-torn edges against clean die-cuts. Section boundaries and strip ends are irregular deckle tears generated from a fixed seed (identical on server and client). Pasted items are clean rectangles with modest corners: 4px on flyer cards and photo mats, 6px on the focus ring, 12px on the tear-off sheet, 20px on the ticket panel and speech bubbles, 14px on stickers, full round on pills, tags, chips and icon buttons. Every pasted object carries a 2-2.5px ink outline; collage shapes carry a 2.5px ink stroke. Old posters are opaque torn strips, rotated 3-6deg, that bleed off the section edge.

## Components

### Buttons
Fat lime pills that lean when touched.
- **Shape:** full round (9999px), 2px ink border.
- **Primary (pill):** zest fill, ink text, 800 caps 15px at 0.02em, 14px 24px padding (10px vertical in the nav), arrow icon trailing.
- **Hover / Active:** lifts 2px and tilts -1.5deg over 200ms ease-out with a deeper shadow; snaps flat on press; disabled at 60% opacity with no motion.
- **Ghost (pill-ghost):** transparent with an ink border; fills ink with paper text on hover.
- **Icon buttons:** 40px ink-outlined circles (theme toggle, menu) that fill ink on hover.

### Chips and Tags
- **Tags:** sticker-coloured full-round pills on flyer cards, 2px ink border, 800 caps 12px; colours rotate through the gouache flats, cream and ink, with ink text on tangerine, grass, flame and cream, and white on magenta, cobalt and grape.
- **Fact chips:** a row hanging under the ticket panel (same card fill and ink border, open top), each a filled Phosphor icon in a gouache colour and a 13-14px semibold line.

### Ticket Panel (signature)
The one calm surface on the page. A white card with a 2.5px ink border, 20px corners and the ticket shadow. In the hero it is one row on desktop: Name, Zalo/phone and Need cells divided by 2px faint ink rules, each with a bold gouache icon, then the lime submit pill; it stacks on phones. The full variant (Contact) adds a title, description and a message field, with bottom-ruled fields that turn grape on focus. Success replaces it with a spring-in confirmation and a green check disc.

### Inputs / Fields
- **Style:** transparent, borderless, 16px ink text with muted placeholder; labels are 13px bold ink above.
- **Focus:** the global 3px grape outline at 3px offset with 6px corners; in the full form the field's bottom rule turns grape.
- **Error:** invalid fields colour their placeholder error-ink (flame in dark) and a 14px semibold alert line appears.

### Navigation
Fixed 72px bar: logo left, 15px 800 caps links that turn flame with a 3px underline on hover, a language switch pill, theme toggle, and the lime "Gửi brief" pill. On mobile a full-height paper sheet lists the links as 2.4rem caps separated by 2px ink rules.

### Flyer Card
Project screenshots pasted on the hoarding: white card, 2.5px ink border, 4px corners, tape on top, image framed in a 2px ink mat at 16:10. Rests at its own tilt; on hover lifts 8px, rotates slightly, deepens its shadow, and the image scales 1.04 over 700ms.

### Paper Strip and Torn Edge
- **Torn Edge:** a full-width seeded deckle SVG (28px tall, 40px from md) in the next field's colour, overlapping the boundary.
- **Paper Strip:** a torn-ended strip drawn behind a list item (service strips, the three Process flyers, the Story timeline notes, old posters) in one gouache flat or cream, with the speckle laid over it, tape on top where it is a pasted note, and the item at its resting tilt.

### Process Flyer
Three taped, torn paper flyers on the ink hoarding (tangerine, cream, cobalt) at -2.2, 1.6 and -1.2deg, offset down the row. The step number is the flyer's headline (numeral role), flat ink or grape, then a 13px step line, a title-caps step name and card body in ink at 85%.

### Timeline Note
Torn, taped notes in tangerine, cobalt, magenta and grass at -2.4 to 1.8deg, each headed by a 3rem caps year, a 17px extrabold title and 14.5px body in ink at 85%.

### Sticker
Die-cut ink sticker with cream 900 italic caps, 14px corners, optional speech tail; it rests at its own angle and leans up to 3deg toward the cursor.

### Tape
A 96x28px translucent cream strip (72% alpha; 35% at night) centred over the top edge of a pasted card at -3deg.

### Marquee
A grape band of headline caps between circled double-chevrons, looping every 60s; the client-screenshot strip reuses it at 90s and pauses on hover.

### Tear-off Sheet
The classic tear-off flyer: a taped white sheet at -1.2deg with the offer on top and a dashed-cut fringe of vertical-text tabs (Zalo, phone, Facebook, email). Tabs lift and tilt -2deg on hover with a 15% gouache wash. Zalo opens a taped QR dialog that springs in.

### Speckle and Old Posters
- **Speckle:** a fractal-noise field of paper-coloured specks laid over every gouache field (hero collage, grape marquee band, magenta Contact) and every strip, note and bubble, under the content.
- **Riso grain:** one static fixed noise layer over the whole page at 7% (multiply; 8% screen at night), never animated.
- **Old Poster:** an opaque gouache paper strip with torn ends, speckle and tape, carrying a giant poster-ghost word in ink at 20% that the strip crops. Rotated 3-6deg, it bleeds off the section edge under section content and flyers: Services, Story (under the founder photo, lg and up), Process (bottom flanks, md and up), Testimonials and Contact.

### Brush Bar
The hero subline reversed out of a rough black brush stroke (cream stroke with ink text at night), bold 1-1.35rem, with its accent words in zest.

## Do's and Don'ts

### Do:
- **Do** end a section at a torn edge in the next field's colour, not at a rule or a straight colour change.
- **Do** paste content: white card, ink outline, tape, a resting tilt between about -2.5deg and +1.8deg.
- **Do** lay the speckle over every gouache field and strip, and use the riso fill on large ink type on paper.
- **Do** set every headline in Be Vietnam Pro 900 caps at line-height 1.34 so stacked diacritics clear the line above.
- **Do** keep text ink on gouache fields and strips, and cream or white on grape.
- **Do** collapse all motion under prefers-reduced-motion: CSS animation and transition go to near zero, the cursor and scroll listeners are not attached, and paste-in entrances start at rest.

### Don't:
- **Don't** use zest lime as a field, strip, letter or decoration; it is for action.
- **Don't** introduce a second type family; one family carries display, sticker and body.
- **Don't** use gradients, glass or blur; colour is flat gouache with paper speckle.
- **Don't** use hard offset shadows; paper lifts with soft ambient shadow.
- **Don't** put photography in the art layer; photos are only pasted content inside cards.
- **Don't** set Vietnamese caps below line-height 1.34.
