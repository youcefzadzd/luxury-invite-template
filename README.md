# Luxury Wedding Invitation Template

A reusable, mobile-first digital wedding invitation built with Next.js (App
Router), Tailwind CSS, Framer Motion and GSAP. Beige / ivory / gold /
burgundy palette, animated tap-to-open envelope with a wax seal, countdown
timer, background music, and a full set of invitation sections.

## Customize everything from one file

Open [`data/invitationData.js`](data/invitationData.js) and edit the values.
Every component on the site reads from this file — you never need to touch
component code to reskin the invitation for a new couple:

- `couple` — names and display order
- `event` — wedding date/time (drives the countdown) and tagline text
- `envelope` — monogram and tap-to-open copy
- `music` — path to your mp3 and whether it auto-plays on open
- `invitationMessage` — the welcome paragraph and signature
- `schedule` — the day's timeline (add/remove items freely)
- `location` — venue name, address, and a Google Maps embed URL
- `dressCode` — style, description, and the colour swatches shown
- `gift` — message, optional registry link and/or bank transfer details
- `rsvp` — heading, deadline text, and where responses are sent
- `footer` — closing monogram, note and hashtag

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
accepts a JSON POST body (`{ name, attending, guests, message }|`), e.g. a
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
- Colours live in `tailwind.config.js` under `ivory`, `beige`, `gold`, and
  `burgundy` — tweak them there if you want a different palette across the
  whole site.
