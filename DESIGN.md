---
name: Armature Labs
description: A studio landing page for apps people use.
colors:
  copper: "#CF7A35"
  copper-hover: "#B4662A"
  graphite: "#0E1116"
  surface: "#1B2029"
  raised: "#1F2630"
  border: "#2C3542"
  text: "#EEF1F5"
  text-soft: "#B7C0CE"
  muted: "#8A94A6"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "46px"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.14em"
rounded:
  sm: "3px"
  md: "8px"
spacing:
  gut: "52px"
  section: "90px"
components:
  button-primary:
    backgroundColor: "{colors.copper}"
    textColor: "#180d04"
    rounded: "{rounded.sm}"
    padding: "15px 24px"
  button-primary-hover:
    backgroundColor: "{colors.copper-hover}"
---

# Design System: Armature Labs

## Overview
**Creative North Star: "The Drafting Sheet"**

The page reads like an engineering drawing of a studio: a graphite sheet, one copper rule doing real work, and measured mono labels annotating the parts. It carries the Armature brand's technical-schematic character without costuming: the diagram is the page, not decoration on it.

The offer and the action are set as text, and proof arrives one app at a time in a live device window rather than a row of equal cards. Colour is restrained: copper marks the active tab, the primary action and the numerals, and nothing else. Rejected directions: the four-apps-in-a-row card grid, the hero-metric template, kickers and eyebrows, and any glass or gradient decoration.

**Key Characteristics:**
- Graphite ground with a single copper accent doing real work.
- Hairline rules as the only structure; mono labels as the annotation layer.
- One live device window as the focal object, not a wall of screenshots.

## Colors
A restrained dark palette: copper on graphite, with a soft grey text ramp for hierarchy.

### Primary
- **Copper** (#CF7A35): the accent. Active tab underline, the primary action fill, the numbered proof-point markers, the "LIVE" caption and the numeral accents in the work list. Clears 4.5:1 as body text on the raised graphite (#1F2630).
- **Copper Hover** (#B4662A): the primary action's hover state only.

### Neutral
- **Graphite** (#0E1116): the page ground.
- **Surface** (#1B2029): the "Work with us" band.
- **Raised** (#1F2630): reserved for the darkest interactive wash.
- **Border** (#2C3542): every hairline rule and the plate border.
- **Text** (#EEF1F5): primary text, 16.69:1 on the ground.
- **Text Soft** (#B7C0CE): lede and secondary prose.
- **Muted** (#8A94A6): mono labels, captions, list URLs.

**The One Copper Rule.** Copper is an accent, never a field. If copper covers more than a tab underline, a button, and a few numerals, it has become decoration and must be pulled back.

## Typography
**Display / Body Fonts:** Archivo (Helvetica Neue, Arial, sans-serif), self-hosted, for all display and prose. **Label Font:** IBM Plex Mono, self-hosted, for every label, number, URL and micro-caption.

### Hierarchy
- **Display** (Archivo 700, 46px, 1.06, -0.02em): the hero headline; "people use." in copper.
- **Heading** (Archivo 700, 34px, 1.06, -0.02em): section titles.
- **Body** (Archivo 400, 16px, 1.55): lede and prose; measure capped near 40ch.
- **Label** (IBM Plex Mono 400, 12px, 0.14em, uppercase): tabs, captions, list URLs, the contact line.

## Layout
A two-column hero: a 460px copy column beside a fluid work column, separated by a 44px gap and 52px gutters. Below the fold, full-width bands separated by hairline rules: a ruled work list (not a card grid), a four-stage row, and a "Work with us" band. Sections use a 90px vertical rhythm; the hero fills the first viewport (min-height 816px). Breakpoints collapse the hero to one column at 1080px and tighten the gutters and type at 640px.

## Elevation & Depth
Nearly flat: hairlines and tonal bands carry the structure. The one lift is the device plate.
**Shadow Vocabulary**
- `0 26px 60px rgba(0, 0, 0, 0.45)` — the work plate only, to seat the light screenshot on the dark sheet.

## Shapes
Small, technical radii: 3px on buttons, 8px on the device plate and its border. Everything else is square. Borders are 1px hairlines in `#2C3542`. The mark is a corner-bracket frame, never filled.

## Components
- **Buttons:** a copper fill, near-black label (#180d04), 3px radius, 15px 24px padding; hover darkens to Copper Hover. One primary action per screen; the header enquiry is plain text.
- **Tabs:** mono uppercase links on a hairline, muted by default; the active tab is white text with a 2px copper rule under it.
- **Work rows:** a four-column ruled list (number, name, description, URL) with a surface hover; not cards.
- **Stages:** a four-column row of mono stage names over muted descriptions, split by vertical hairlines.
- **Device plate:** a real screenshot of a live app, 8px radius, hairline border, the single lift shadow, with a mono caption foot (LIVE, URL, OPEN).

## Do's and Don'ts
### Do:
- **Do** keep the two-column hero: set text beside one live device window.
- **Do** let copper do real work: the active tab, the primary action, the numerals.
- **Do** use IBM Plex Mono for every label, number and URL, uppercase with 0.14em tracking.
- **Do** use real screenshots of the live apps, cropped to remove their own chrome.

### Don't:
- **Don't** add kickers, eyebrows, or section numbers.
- **Don't** arrange the apps as a row of equal icon-and-text cards.
- **Don't** use gradient text, glass, or blur as decoration.
- **Don't** let copper become a field or cover more than an accent.
