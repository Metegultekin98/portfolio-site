# Portfolio

My portfolio site, with an 80s synthwave look: a neon grid, a striped sun, scanlines and pixel fonts.

![Landing page with my name over a striped sun and a pink neon grid](.github/preview.jpg)

## Stack

Next.js 16 with the Pages Router, React 18, TypeScript, Tailwind CSS and Framer Motion. Every page is static, so there is no backend.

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
- PAUSE stops the background animation. If your system asks for reduced motion, it never starts.

## Fonts

- Headings: Press Start 2P, from Google Fonts
- Text: VT323, from Google Fonts
- Client names and buttons: Nunito, from Google Fonts
- Menu: VCR OSD Mono by Riciery Leal
- My name: Outrun Future by Andeh Pinkard, free for personal use only
