# Portfolio

My portfolio site, with an 80s synthwave look: a neon grid, a striped sun, scanlines and pixel fonts. It is live at [metegultekin.dev](https://metegultekin.dev).

![Landing page with my name over a striped sun and a pink neon grid](.github/preview.jpg)

## Stack

Next.js 16 with the Pages Router, React 19, TypeScript, Tailwind CSS and Framer Motion. Every page is static, so there is no backend.

## Running it

You need Node.js 20.9 or newer and Yarn 1.

```bash
yarn install
yarn dev
```

The site is then at http://localhost:3000. Use `yarn build` and `yarn start` for a production build, and `yarn lint` for ESLint.

## Where things are

- `options/` holds most of the content: clients, experience, projects, skills and contact links.
- `components/sections/` has one component for each section of `/home`.
- `components/Synthwave.tsx` and `public/static/styles/layout_bg.css` draw the sky, the sun, the grid and the scanlines.
- `components/Modal/` is the window that opens from an experience card.

## How some of it works

- The modal is a native `<dialog>`, so the browser handles focus and the Escape key. It closes when its curtain animation ends.
- The jitter on the headings moves two coloured copies of the text with `transform`. My first version animated `text-shadow`, which repainted the text on every frame.
- One CSS variable, `--horizon`, moves the sky and the grid together when you go from the landing page to `/home`.
- PAUSE stops the background animation, and the song if it is on. Play and pause in the player do the same, because the page and the player send each other messages. If your system asks for reduced motion, the animation never starts.
- The speaker button plays Nightcall by Kavinsky in the official SoundCloud player, so there is no music file in this repo. The player loads when you press the button, and the song keeps playing when you change pages.
- Safari only lets a sound start inside the tap itself, and a player that is still loading misses that moment. So in Safari the player loads hidden, right after the page, and the first tap plays the song.
- Some Android browsers, such as Opera GX, only start a sound after a tap inside the SoundCloud player itself. The bar says PRESS PLAY when that happens, and the background keeps moving. The page follows the play and pause messages of the player only after the first sound, because a blocked song sends both. Turning the music off pauses and hides the player instead of removing it, so that extra tap is needed once per visit.
- If SoundCloud refuses the song or no sound arrives within ten seconds, the bar says NO SIGNAL and the rest of the site keeps working. On a slow connection the song can still come in later.
- The volume buttons copy an old TV remote: every press moves one green bar, and holding a button keeps them moving. The meter disappears after three seconds, and the volume is remembered for the next visit. iPhones do not let a page set the volume, so the buttons are hidden there.
- Safari on iOS 26 shows the page behind its own bars, unless it finds a fixed bar at that edge and can copy the colour. The scanlines are taller than the screen so that Safari looks past them and finds the header and the menu. `--status-bar` is the colour it copies for the strip behind the clock. Safari never draws fixed elements there, so on iOS the scanlines fade in just below the strip.
- Vercel Web Analytics counts page views by country and page. It uses no cookies and does not tie a visit to a person.

## Fonts

- Headings: Press Start 2P, from Google Fonts
- Text: VT323, from Google Fonts
- Client names and buttons: Nunito, from Google Fonts
- Menu and volume meter: VCR OSD Mono by Riciery Leal
- My name: Outrun Future by Andeh Pinkard of Press Gang Studios, free for non-profit projects
