# Portfolio

The personal portfolio of Huỳnh Hoàng Phong.

## Scope

- **Public portfolio.** A responsive pixel-art page for exploring projects, skills, and research. Project cards can be populated as content becomes available.
- **Local admin.** A pixel-art editor for projects, skill groups, and research entries.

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
| `src/data/portfolio.ts` | Profile and content types |
| `src/data/portfolio-content.json` | Public projects, skill groups, and research |
| `src/styles.css` | Shared palette, typography, pixel frames, and motion |
| `src/assets/` | Page illustrations |

After starting Vite, open [the local admin](http://localhost:5173/admin). Select Projects, Skills, or Research. **Save entry** and confirmed deletions update the local Viewer immediately when it is open in the same browser on the same address. Use **View Profile** to open it. These preview changes are kept in browser storage. Use **Save content** to write the project's `src/data/portfolio-content.json` through the browser's file picker. Browsers without the picker download the JSON instead. In that case, replace the project file with the download. Commit and deploy the content file to publish changes.

The Viewer displays up to two project cards at once on desktop and one on smaller screens. With more than two projects, the desktop carousel advances one card at a time unless reduced motion is enabled or autoplay is paused. Research links and project demo links use the same external-link indicator.

The admin is available only on a loopback address in Vite development mode. The production bundle contains the public portfolio and its published data. There is no hosted admin endpoint. A future hosted editor would need server-side authentication and authorization before accepting content changes.

In the admin, use Tab to focus a control, then the arrow keys to move between nearby controls. Enter or Space activates a focused button. Moving or selecting a control plays a short electronic sound unless muted in the sidebar. Up and Down move between form fields. In a multiline field, they move the caret until it reaches the start or end of the text.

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
