# Tejas & Soumya — Wedding Invitation

A pastel-pink, floral Indian wedding invitation built with React, Vite, Tailwind (base import only), Framer Motion and Lucide React. Static frontend — no backend or environment variables.

## Run
```bash
npm install
npm run dev        # local preview
npm run build      # production build in dist/
```
Node 20+ recommended.

## Everything editable lives in `src/config/wedding.js`
- **Names and parents**
- **`year`** — not confirmed yet, so it is `''`. Add e.g. `'2027'` to switch on the countdown, weekdays on cards, the year on the date seal, and the "Add to calendar" button.
- **`events`** — Poshamma (14 Feb), Sangeet (19 Feb), Haldi (20 Feb, 5:00–5:30 PM), Wedding (22 Feb). Leave `time` / `startTime` empty for any unconfirmed timing; nothing is displayed for it. To add a time later, fill `time` (shown on the card) and `startTime` as 24h `"HH:MM"` (used for the countdown and calendar file).
- **`venue`** — Padmavati Conventions. `mapsUrl` is the supplied Google Maps link used by *Get directions*. `address` is empty because it could not be verified from the share link; once you paste it, it appears under the venue name, in the scratch card, and is what *Copy address* copies. Optionally paste a Google Maps "Embed a map" `src` into `mapEmbedUrl` to show a live map instead of the preview card.
- **Blessing, hidden message, music path, gallery paths and captions**

## Photos
The "Our story" carousel reads `images.gallery` (`/images/1.jpeg` … `/images/6.jpeg`). Put your photos in `public/images/` with those names. A missing photo shows a soft monogram card instead of a broken image. Captions are in `captions`.

## Music
Add your own licensed MP3 at `public/music/wedding.mp3`. Playback starts only when a guest taps the music button.

## Structure
```
src/App.jsx                      page assembly, nav, scroll reveals
src/config/wedding.js            all wedding details
src/lib/dates.js                 date / countdown / calendar helpers
src/components/Florals.jsx       shared flower, marigold, petal and icon art
src/components/InvitationCover   arch cover
src/components/Hero, Family, Events, Venue, StoryCarousel,
                ScratchReveal, WeddingCountdown, Blessing,
                HiddenBlessing, Closing, MusicPlayer
```
Animations are CSS-driven and switch off for visitors who prefer reduced motion.
