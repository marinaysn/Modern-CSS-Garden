# Modern CSS Garden

A small, growing collection of original designs in plain HTML and modern CSS. No framework, no build step. JavaScript is only used where CSS alone can't do the job.

**Live:** https://marinaysn.github.io/Modern-CSS-Garden/

## Designs

The front page lists the sections: buttons, cards, images, areas, inputs, sliders, progress bar, menus, lists, textareas, text effects, effects, login pages and password check. Click a section to see its designs.

| # | Section | Design | Main technique |
|---|---|---|---|
| 001 | Buttons | [Daybreak button](designs/001-daybreak-button) | `@property`, layered gradients, CSS nesting |
| 002 | Effects | [Juice blast](designs/002-juice-blast) | SVG filter, `@keyframes` with random custom properties, `:has()` colors, small script |
| 003 | Cards | [Seed packet](designs/003-seed-packet) | `:has()` with a checkbox, SVG line drawing, `linear()` spring easing |
| 004 | Buttons | [Neon Buttons](designs/004-neon-buttons) | `@property`, `conic-gradient()`, `mask-image` |
| 005 | Effects | [Prism Portal](designs/005-prism-portal) | Popover API, `@starting-style`, `clip-path` |
| 006 | Buttons | [Fill buttons](designs/006-fill-buttons) | `clip-path` shapes, a second text layer with `attr()` |
| 007 | Menus | [Firefly menu](designs/007-firefly-menu) | CSS anchor positioning, `:has()`, `aria-current` |
| 008 | Login Pages | [Page turn login](designs/008-page-turn-login) | 3D transforms, `backface-visibility`, `inert`, small script |
| 009 | Password Check | [Password plant](designs/009-password-plant) | One `@property` number drives an SVG, `offset-path`, `color-mix()`, small script |
| 010 | Buttons | [Flip button](designs/010-flip-button) | 3D transforms, `backface-visibility`, perspective |
| 011 | Effects | [Pond clock](designs/011-pond-clock) | `sin()` and `cos()`, `@property` colors, SVG filter, container units, small script |
| 012 | Text effects | [Lantern letters](designs/012-lantern-letters) | stacked `drop-shadow()`, `calc()` and `hypot()`, `@property`, container units, small script |
| 013 | Textareas | [Growing letter](designs/013-growing-letter) | `field-sizing: content`, `:focus-within`, paper texture |
| 014 | Effects | [Cocoa popup](designs/014-cocoa-popup) | `<dialog>`, `::backdrop` with `backdrop-filter`, `@starting-style`, `@property`, small script |
| 015 | Lists | [Ladybug list](designs/015-ladybug-list) | `:has()` adds up the ticks, CSS counters, `@property`, `sin()` |
| 016 | Cards | [Soft glow cards](designs/016-soft-glow-cards) | blurred linear gradients, fading scale, click selection |
| 017 | Cards | [Pop-up trips](designs/017-pop-up-trips) | photos in two layers, radio cards with `:has()`, `grid-template-rows` from `0fr` to `1fr`, `@property`, container query |
| 018 | Sliders | [Year slider](designs/018-year-slider) | paused animations moved by a negative `animation-delay`, `light-dark()` in keyframes, styled range input, small script |
| 019 | Inputs | [Hungry caterpillar](designs/019-hungry-caterpillar) | `@starting-style`, floating label with `:placeholder-shown`, `:user-invalid`, `@property`, container units, small script |
| 020 | Sliders | [Season slider](designs/020-season-slider) | `clip-path`, a CSS reveal variable, SVG scenes, range input |
| 021 | Sliders | [Car showroom](designs/021-car-showroom) | `clip-path` opening from a column, radio buttons with `:has()`, delayed transitions, `color-mix()` |
| 022 | Images | [Foggy window](designs/022-foggy-window) | `backdrop-filter`, `mask-image`, container units (`cqw`, `cqh`) in `background-position`, SVG noise, small script |
| 023 | Progress Bar | [Garden progress](designs/023-garden-progress) | SVG `pathLength`, animated `stroke-dashoffset`, range inputs, small script |
| 024 | Scrollbars | [Day and night scrollbar](designs/024-day-and-night-scrollbar) | `::-webkit-scrollbar`, `animation-timeline: scroll()`, `@property` colors |
| 025 | Scrollbars | [Ladybug vine](designs/025-ladybug-vine) | `scroll-timeline`, `timeline-scope`, `animation-range`, a see-through native scrollbar |
| 026 | Scrollbars | [Cyan scrollbar](designs/026-cyan-scrollbar) | `::-webkit-scrollbar` thumb and track, `scrollbar-color` fallback |
| 027 | Scrollbars | [Reading ribbon](designs/027-reading-ribbon) | `scroll-timeline`, `timeline-scope`, gradient reading progress |
| 028 | Areas | [Into the forest](designs/028-into-the-forest) | `animation-timeline: scroll()`, `animation-range`, fixed background, moving fog and fireflies |
| 029 | Effects | [Dandelion wishes](designs/029-dandelion-wishes) | CSS shapes, `repeating-conic-gradient()`, animated drifting seeds, small script |
| 030 | Menus | [Flower menu](designs/030-flower-menu) | `popover`, `@starting-style`, `sin()` and `cos()`, `@property` number, `:has()`, small script |
| 031 | Areas | [Let it rain](designs/031-let-it-rain) | parallax with `animation-timeline: scroll()` and a `--speed` per layer, `clip-path: polygon()`, `mask-image`, SVG rain |
| 032 | Text effects | [Snowy letters](designs/032-snowy-letters) | `@property` length, stacked `text-shadow`, SVG filter, different transitions for on and off, small script |
| 033 | Areas | [Swing parallax](designs/033-swing-parallax) | three photo layers, a title that slides behind the cut-out swing, pointer and keyboard movement, CSS transforms, small script |
| 034 | Areas | [Split view](designs/034-split-view) | `clip-path: polygon()`, duplicate color layers, pointer and keyboard movement, small script |
| 035 | Lists | [New Year's list](designs/035-new-year-list) | `:has()` starts the fireworks, `stroke-dasharray` and `stroke-dashoffset`, SVG `<use>`, `clip-path` stars |
| 036 | Cards | [Meet the team](designs/036-meet-the-team) | `perspective`, `preserve-3d`, `translateZ()` layers, `backface-visibility`, `object-position` |
| 037 | Inputs | [Departure board](designs/037-departure-board) | split flaps with `rotateX()` and four halves, `content: var()`, `animationiteration`, container units, script |
| 038 | Cards | [Quiet places](designs/038-quiet-places) | one color per card with `color-mix()`, `translate` with a 0 / 1 variable, staggered delays, no JavaScript |
| 039 | Areas | [Compass scroll](designs/039-compass-scroll) | layered photo, `clip-path` foreground, `animation-timeline: scroll()`, different scroll speeds |
| 040 | Textareas | [Candle letter](designs/040-candle-letter) | one `@property` number for wax, light and paper, `color-mix()`, `@keyframes` flame, small script |
| 041 | Menus | [Glow menu](designs/041-glow-menu) | layered `box-shadow`, `text-shadow`, `color-mix()`, hover and focus glow, `aria-current`, small script |
| 042 | Effects | [Paper windmill](designs/042-paper-windmill) | `clip-path` paper blades, CSS rotation, pointer capture, frame-rate-independent acceleration and coasting, small script |
| 043 | Areas | [Cave walk](designs/043-cave-walk) | photo cut into layers, `view-timeline` with `position: sticky`, one `--grow` number per layer |
| 044 | Progress Bar | [Knitted progress](designs/044-knitted-progress) | one `@property` number, `round()` for whole rows, `sqrt()` for the ball of yarn, `mask` stitches, CSS counter, small script |
| 045 | Menus | [Dropdown menu](designs/045-dropdown-menu) | staggered 3D transforms, `transform-origin`, `aria-expanded`, `inert`, small script |
| 046 | Menus | [Gelato menu](designs/046-gelato-menu) | full-page `::before` with `attr()`, `letter-spacing` transition, `:has()`, container units, `mask` |
| 047 | Progress Bar | [Tea time](designs/047-tea-time) | one `@property` number, `color-mix()`, CSS glass and steam, `requestAnimationFrame`, range input |
| 048 | Lists | [Long cat](designs/048-long-cat) | `<details name>`, `::details-content`, `interpolate-size`, `linear()` spring easing, `:has()`, inline SVG |
| 049 | Areas | [Sunset navigation](designs/049-sunset-navigation) | fixed navigation, sliding pseudo-element, `IntersectionObserver`, SVG landscape |

Sunset navigation is inspired by [Navbar Fixed Top after Scrolling using AOS plugin](https://www.youtube.com/watch?v=QBdEv99m5Xw&t=8s) by Divinector, with its own code and design.

Gelato menu is inspired by [Pure CSS Creative Menu Hover Effects](https://www.youtube.com/watch?v=hW0EVM12b5g&t=11s) by Online Tutorials, with its own code and design.

Dropdown menu is inspired by [How to Create a Dropdown Menu using HTML CSS](https://www.youtube.com/watch?v=YKAzmVA6vqY) by Divinector, with its own code and design.

Pop-up trips is inspired by [CSS Responsive Card Hover Effects](https://www.youtube.com/watch?v=8b2mTq0Xrtw) by Online Tutorials, with its own code and design.

Garden progress is inspired by [Circle Progress Bar Using Html CSS and SVG](https://www.youtube.com/watch?v=t7eHSAXW718) by Online Tutorials, with its own code and design.

Soft glow cards is inspired by [Pure CSS Glowing Effect on Hover](https://www.youtube.com/watch?v=ZCk8jhbAF1I) by Divinector, with its own code and design.

Cocoa popup is inspired by [Popup with blurred background](https://www.youtube.com/watch?v=snhpoxtLugU) by Online Tutorials, with its own code and design.

Flip button is inspired by [CSS 3D Flip on Hover](https://www.youtube.com/watch?v=vVtIucu6EfQ&t=12s) by Online Tutorials, with its own code and design.

Pond clock is inspired by [Digital Clock UI Design](https://www.youtube.com/watch?v=fSYG0xZIc8A) by Online Tutorials, with its own code and design.

Neon Buttons is inspired by [CSS Animation & Hover Effects](https://www.youtube.com/watch?v=qXj-KdVtPRA) by Online Tutorials, with its own code and design.

Juice blast is inspired by [Liquid Blast Effects](https://www.youtube.com/watch?v=JsKK4W8JhD4) by Online Tutorials, with its own code and design.

Designs work by keyboard and touch, and respect `prefers-reduced-motion`. Each one supports dark and light mode through `color-scheme` and `light-dark()`.

## Run it

Open `index.html` in a browser. Each design also opens on its own from its folder.

## Folders

- `index.html`: the front page with the list of sections
- `sections/`: one page for each section
- `designs/`: one folder for each design, with its own HTML, CSS, images and script
- `style.css` and `theme.js`: the gallery's own look and its dark / light button

## Add a design

1. Create `designs/049-name/` with its own `index.html` and `style.css`.
2. In the section page (for example `sections/buttons.html`), copy one `<article>` and change the folder name, number (`code-001`), title, text and HTML code. The popup reads the CSS straight from the design's `style.css`.
3. Update the design count on the front page, and add a row to the table above.

## Open a new section

1. Copy `sections/buttons.html`, rename it (for example `sections/tables.html`), and change its title, heading and designs.
2. In the main `index.html`, copy one line of the list and change the link, name and count.
