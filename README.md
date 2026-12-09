# Portfolio

The personal portfolio of Huỳnh Hoàng Phong.

## Scope

- **Public portfolio.** A responsive pixel-art page for exploring projects, skills, and research. Project cards can be populated as content becomes available.
- **Admin page.** A planned interface for updating portfolio content and skills. The workflow and editing controls will be discussed separately.

## Run locally

The public frontend uses React, TypeScript, Vite, and Tailwind CSS. With Node.js installed, run the following commands.

```powershell
npm ci
npm run dev
```

Run `npm run build` to type-check the code and generate a production build in `dist/`.

## Structure

| Path | Purpose |
| --- | --- |
| `src/App.tsx` | Composes the public page |
| `src/components/layout/` | Navigation and shared layout |
| `src/components/portfolio/` | Hero, Projects, Skills, and Research sections |
| `src/components/ui/` | Shared presentation components |
| `src/data/portfolio.ts` | Profile, project list, skill groups, and research content |
| `src/styles.css` | Shared palette, typography, pixel frames, and motion |
| `src/assets/` | Page illustrations |

Projects displays two empty frames while the project list is empty. Add entries to `projects` to render project cards. Edit `skillGroups` to update the Skills section. Both sections receive their data through props so they can later use the admin data source.

## Design and interaction

Hero animations use React for positioning and CSS keyframes for stepped pixel motion. Coffee steam, subtle poodle movement and blinking, and typing hands are layered over the workspace illustration. The scene is static with reduced motion, and typing plays once on narrow screens.

A small record player beside the laptop opens the Jukebox. Drag any part of the window outside its controls, or focus the top edge and use the arrow keys to move it. Select the track title to choose an instrumental recording. The switch plays or pauses the selected recording, and the arrow buttons seek backward or forward by 10 seconds. Minimizing keeps the music playing. Closing the window stops the music and resets the track. During playback, the record label spins beneath the stationary tonearm. Reduced motion disables the spin.

The character greets visitors after a short mouse hover, a tap, or keyboard activation. React swaps the head-and-neck poses and displays a pixel dialogue bubble based on the visitor's local hour. Reduced motion displays the greeting immediately.

The desk lamp and poodle are interactive. Activating the lamp toggles the warm light in the workspace. Activating the poodle briefly opens its eyes and shows a pixel speech bubble.

The cloud button toggles a vertical rain layer inside the window. Both states render the same pixel city illustration and palette. Reduced motion renders stationary rain marks.

The shelf clock displays Ho Chi Minh City time in 24-hour format. It updates on the minute and resynchronizes when the page becomes visible. Activating it opens a draggable pixel panel with the local date and a configurable countdown. Minimizing the panel shows the remaining hours and minutes on the shelf clock, rounded up to the next minute while the countdown runs in seconds.

The site bundles Jersey 15 for headings and VT323 for body text. The shared `pixel-frame` class provides stepped corners and hard highlights and shadows for cards, thumbnails, skill tags, and buttons. The main workspace illustration is a lossless 396 × 172 pixel-grid asset with a limited palette and pixelated scaling. A separate, softly blended strip extends the illustration into the Projects background. Navigation uses short mint pixel flames at the lower corners on pointer hover and keyboard focus. CSS motion respects the device's reduced-motion preference.

The wall calendar displays the current day in Ho Chi Minh City. Open it to browse months across years and see how many calendar days remain after today. Drag the title bar or use arrow keys while it is focused to move the window. The current day's cell toggles a green check and saves it in this browser. Previous checks remain visible, and skipped days stay blank.

## Jukebox music credits

The following recordings are included as downloaded from the artists and licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).

- [Almost in F](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100394) by Kevin MacLeod, from Incompetech.
- [Gymnopédie No. 1](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100787) by Erik Satie, recorded by Kevin MacLeod, from Incompetech.
- [Snowfall](https://www.scottbuckley.com.au/library/snowfall/) by Scott Buckley, from the Scott Buckley Creative Commons Music Library.
