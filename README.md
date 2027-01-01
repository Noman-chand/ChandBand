# Chand Music Band

A static React website (Vite). Bookings open WhatsApp with the message already written. There is no backend.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Change the content

| What | File |
| --- | --- |
| WhatsApp number, city, Facebook / Instagram / TikTok / YouTube links | `src/content/site.js` |
| Footer text | `src/content/footer.js` |
| Home page text and YouTube videos | `src/content/home.js` |
| Services | `src/content/services.js` |
| About page, singer's name, photo and bio | `src/content/about.js` |
| Reviews in English and Urdu | `src/content/reviews.js` |
| Team members and their photos | `src/content/team.js` |
| Our father, Chand Kamran (About page and Home teaser) | `src/content/about.js` (`founder`) |
| Instruments lesson | `src/content/instruments.js` |
| Questions and answers | `src/content/faq.js` |
| Colours and fonts | `src/styles/index.css` (Tailwind) and `src/theme/colors.js` (MUI) |

## Before you publish

- [ ] Add the WhatsApp number
- [ ] Add the singer's name, bio and photo
- [ ] Check that the services match what the band really offers
- [ ] Replace the sample reviews with real ones

## Logo files

`public/logo-light.svg`, `public/logo-dark.svg`, `public/logo-on-blue.svg`, `public/favicon.svg`

## Build

`npm run build` creates the site in `dist`. `vercel.json` (Vercel) and `public/_redirects`
(Netlify, Cloudflare Pages) make links such as `/services` work after a refresh.
