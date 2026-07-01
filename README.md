# Luxury Wedding Invitation Template

A reusable, mobile-first digital wedding invitation built with Next.js (App
Router), Tailwind CSS, Framer Motion and GSAP. Beige / ivory / gold /
burgundy palette, animated tap-to-open envelope with a wax seal, countdown
timer, background music, and a full set of invitation sections.

## Customize everything from one file

Open [`data/invitationData.js`](data/invitationData.js) and edit the values.
**This is the only file you ever need to touch** — every page and every
color reads from it, nothing is hardcoded in the components.

| Want to change...        | Field in `invitationData.js`                          |
| ------------------------- | ------------------------------------------------------ |
| Groom's name               | `couple.groomName`                                      |
| Bride's name                | `couple.brideName`                                       |
| Wedding date & time (countdown) | `event.dateTimeISO` (exact format, drives the timer) |
| Date/time as displayed on the page | `event.displayDate`, `event.displayDay`, `event.displayTime` |
| Venue name                  | `location.venueName`                                     |
| Address                     | `location.address`                                       |
| Google Maps link            | `location.mapEmbedUrl` (embed) and `location.mapLinkUrl` (directions button) |
| Song / background music     | `music.src`                                               |
| Groom's family name          | `families.groomFamily`                                    |
| Bride's family name           | `families.brideFamily`                                    |
| Invitation text              | `invitationMessage.heading` and `invitationMessage.body` |
| Template colors (whole site) | `theme.colors` — every hex code in this block           |
| Schedule / timeline          | `schedule` (array — add/remove items freely)             |
| Dress code                   | `dressCode`                                               |
| Gift preference               | `gift`                                                    |
| RSVP text & where replies go  | `rsvp`                                                    |
| Footer note & hashtag         | `footer`                                                   |

Every field has an Arabic comment above it in the file explaining what it
controls, so you can find things quickly.

### How the color system works

`theme.colors` holds every hex code used across the site (`ivory`, `beige`,
`gold`, `burgundy`, `charcoal`, each with light/dark variants). These are
converted into CSS variables at build time (`lib/theme.js` +
`app/layout.js`) and every component — from the envelope's wax seal to the
RSVP button — reads its color from those variables. Change a hex code in
`theme.colors` and the entire site recolors itself; no component file or
Tailwind config needs to be touched.

## Adding your own media

- **Music**: drop an mp3 in `public/audio/` and point `music.src` at it,
  e.g. `/audio/our-song.mp3`.
- **Photos**: drop images in `public/images/` and reference them
  (e.g. `/images/couple.jpg`) from any component you extend.
- **Map**: in Google Maps, open your venue → Share → Embed a map → copy the
  `src` URL from the `<iframe>` snippet into `location.mapEmbedUrl`. Use the
  regular "Share → Copy link" URL for `location.mapLinkUrl` (the "Get
  Directions" button).

## RSVP responses

By default, RSVP submissions are saved to the browser's `localStorage`
(key `rsvps`) — fine for a lightweight, no-backend invitation. To collect
them centrally, set `rsvp.submitEndpoint` in the config to any URL that
accepts a JSON POST body (`{ name, attending, guests, message }`), e.g. a
serverless function, Formspree, or your own API route.

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Tech notes

- Envelope interaction and micro-animations use **Framer Motion**.
- Scroll-triggered reveals mostly use Framer Motion's `whileInView`; the
  schedule timeline's connecting line draws in on scroll using **GSAP +
  ScrollTrigger** (see `components/ScheduleTimeline.jsx`).
- Fonts (`Great Vibes` for the script/display type, `Playfair Display` for
  headings, `Cormorant Garamond` for body text) are loaded via
  `next/font/google` in `app/layout.js`.
- Colors are driven entirely by `data/invitationData.js` → `theme.colors`
  (see above). `tailwind.config.js` and `app/globals.css` read the
  resulting CSS variables — you shouldn't need to edit either file to
  reskin an invitation.
