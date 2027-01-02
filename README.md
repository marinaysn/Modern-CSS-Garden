# Modern CSS Garden

A small, growing collection of original designs in plain HTML and modern CSS. No framework, no build step. JavaScript is only used where CSS alone can't do the job.

**Live:** https://marinaysn.github.io/Modern-CSS-Garden/

## Designs

The front page lists the sections alphabetically: areas, backgrounds, buttons, cards, effects, errors, images, inputs, lists, loaders, login pages, menus, password check, progress bar, scrollbars, sliders, text effects and textareas. Click a section to see its designs.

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
| 050 | Menus | [Trail signs](designs/050-trail-signs) | `perspective`, `rotateY()` around a `transform-origin` hinge, `preserve-3d` layers, `clip-path` arrows, `linear()` easing, `:has()`, small script |
| 051 | Menus | [Perspective menu](designs/051-perspective-menu) | alternating `rotateY()`, per-row `perspective`, gradient panels, radio palettes with `:has()`, small script |
| 052 | Buttons | [Action buttons](designs/052-action-buttons) | `data-state`, `grid-template-columns` from `0fr` to `1fr`, `clip-path` hold to confirm, SVG `pathLength`, `transitionend`, small script |
| 053 | Buttons | [Inquiry button](designs/053-inquiry-button) | SVG `pathLength`, traced border, `stroke-dashoffset` checkmark, state attributes, small script |
| 054 | Images | [Picture reel](designs/054-picture-reel) | `rotate` around a far `transform-origin`, photo depth with `mask` and `calc()`, custom properties, small script |
| 055 | Menus | [Foldout menu](designs/055-foldout-menu) | `perspective`, `rotateX()` from a top hinge, `clip-path` folded edge, `inert`, local photograph, small script |
| 056 | Loaders | [Crescent loader](designs/056-crescent-loader) | `conic-gradient()`, radial `mask`, CSS rotation, pause with `:has()`, no JavaScript |
| 057 | Loaders | [Liquid loader](designs/057-liquid-loader) | SVG blur and alpha matrix, `@property` distance, central percentage, pause with `:has()`, simulated progress and restart script |
| 058 | Loaders | [Equalizer loader](designs/058-equalizer-loader) | animated `clip-path: inset()` with `round`, negative `animation-delay`, `steps()` dots, pause with `:has()`, no JavaScript |
| 059 | Loaders | [Signal loader](designs/059-signal-loader) | `@property` light per column, `oklch()` hue steps, `color-mix()`, negative `animation-delay`, pause with `:has()`, no JavaScript |
| 060 | Loaders | [Snake border loader](designs/060-snake-border-loader) | SVG `pathLength`, thick `stroke-dasharray`, animated `stroke-dashoffset`, pause with `:has()`, no JavaScript |
| 061 | Loaders | [Coming soon loader](designs/061-coming-soon-loader) | cylindrical letters with `rotateY()` and `translateZ()`, `preserve-3d`, horizontal rings, pause with `:has()`, no JavaScript |
| 062 | Loaders | [Folding loader](designs/062-folding-loader) | SVG `pathLength`, `stroke-dasharray` and `stroke-dashoffset` on a very thick stroke, `:has()` to show the trick and to pause, no JavaScript |
| 063 | Loaders | [Paper wave loader](designs/063-paper-wave-loader) | `box-shadow` as the only visible part, animated `z-index` and `scale`, negative `animation-delay`, no JavaScript |
| 064 | Loaders | [Comet loader](designs/064-comet-loader) | `conic-gradient()` tails, radial `mask`, mirrored `scale`, `animation-direction: reverse`, no JavaScript |
| 065 | Loaders | [Ring wheel loader](designs/065-ring-wheel-loader) | `perspective`, `rotateX()` and `translateZ()` wheel with a counter turn, `oklch()` hues, negative `animation-delay`, no JavaScript |
| 066 | Loaders | [Neon sign loader](designs/066-neon-sign-loader) | layered `text-shadow` and `box-shadow` glow, SVG brick tile, one keyframe with a delay per letter, no JavaScript |
| 067 | Loaders | [Ripple loader](designs/067-ripple-loader) | `transform-style: preserve-3d`, `translateZ()` on a tilted plane, rings from `inset` and `calc()`, `oklch()` hues, no JavaScript |
| 068 | Loaders | [Rainbow pencil loader](designs/068-pencil-loader) | `@property` angle, two masks with `mask-composite: intersect`, `conic-gradient()` rainbow, inline SVG, no JavaScript |
| 069 | Loaders | [Snake loader](designs/069-snake-loader) | `stroke-dashoffset` body, `offset-path` head, SVG `pathLength`, keyframes timed to the path, no JavaScript |
| 070 | Loaders | [Cat and yarn loader](designs/070-cat-yarn-loader) | one `@property` number for the ball, the thread and the eyes, `stroke-dashoffset`, easing per keyframe, inline SVG, no JavaScript |
| 071 | Loaders | [Segmented loader](designs/071-segmented-loader) | SVG segments, one `@property` progress value, clamped `color-mix()`, simulated percentage and restart script |
| 072 | Loaders | [Sweep loader](designs/072-sweep-loader) | clipped gradient sweep, independent `translate` and `scale`, eased keyframes, pause with `:has()`, no JavaScript |
| 073 | Loaders | [Document loader](designs/073-document-loader) | SVG `pathLength` line drawing, clipped scan, staggered delays, timed checkmark, pause with `:has()`, no JavaScript |
| 074 | Loaders | [Stair loader](designs/074-stair-loader) | shared wave keyframes, negative `animation-delay`, pale step edges, pause with `:has()`, no JavaScript |
| 075 | Login Pages | [Mist login](designs/075-mist-login) | `:has()` with `:valid`, `filter: blur()` and `backdrop-filter`, `:user-invalid`, floating labels, small script |
| 076 | Cards | [Café regulars](designs/076-cafe-regulars) | `display: contents` in one grid, a frame drawn with `@property` and a conic `mask`, `color-mix()`, `:has()`, no JavaScript |
| 077 | Cards | [Photo stack cards](designs/077-photo-stack-cards) | repeated photo layers, indexed `translate` and opacity, hover and focus, `aria-pressed`, small script |
| 078 | Text effects | [Greetings from](designs/078-greetings-from) | `background-clip: text` over the same photo, `clip-path: circle()` reveal, stacked `text-shadow` with an `@property` depth, perforated `mask`, `:has()`, no JavaScript |
| 079 | Cards | [Shine team cards](designs/079-shine-team-cards) | skewed gradient shine, blue overlay, delayed detail reveal, `aria-pressed`, small script |
| 080 | Cards | [Table for four](designs/080-table-for-four) | wrapping flex columns, alternating `order`, checkerboard photo and text layout, responsive breakpoints, no JavaScript |
| 081 | Cards | [Corner lights](designs/081-corner-lights) | `skew()` on a gradient behind the card, blurred copy as glow, `@property` gradient stop, half a pane with `backdrop-filter`, `:has()`, no JavaScript |
| 082 | Cards | [Kind words](designs/082-kind-words) | CSS scroll snap carousel, responsive groups, portraits, page dots, pausable automatic slides, script |
| 083 | Images | [On the water](designs/083-on-the-water) | mirrored photo with `scale: 1 -1` and a `mask`, SVG `feTurbulence` and `feDisplacementMap` waves moved by CSS, `perspective()` turn, `:has()`, no JavaScript |
| 084 | Areas | [The Flip Side](designs/084-flip-side-cafe) | tossed letters with `rotateX()` and a delay per letter, restarted by switching `animation-name`, full-page photos in `::before`, `popover`, `:has()`, no JavaScript |
| 085 | Cards | [Center reveal cards](designs/085-center-reveal-cards) | centre-origin `scale`, staggered icon transitions, inline SVG icons, focus reveal, local action previews, small script |
| 086 | Cards | [Weekend plans](designs/086-weekend-plans) | title in a border gap with animated `flex-grow`, photo opened with `clip-path: inset()`, CSS counters with `:checked`, `:has()`, no JavaScript |
| 087 | Text effects | [Ghost text](designs/087-ghost-text) | per-letter `filter: blur()`, layered `text-shadow`, asymmetric transitions, staggered Web Animations replay |
| 088 | Login Pages | [Lamp login](designs/088-lamp-login) | one animated `@property` number for all the light, `color-mix()`, `:has()` with `:checked` and `:valid`, `clip-path` light beam, small script |
| 089 | Password Check | [Cabin lock](designs/089-cabin-lock) | rules added up with `:has()` and `calc()`, one `@property` score for color, bar and lock, `counter()` percent, small script |
| 090 | Text effects | [Social reveal](designs/090-social-reveal) | expanding line, staggered icon transitions, inline SVG, keyboard and touch disclosure |
| 091 | Login Pages | [Liquid login](designs/091-liquid-login) | `clip-path: shape()` with two wavy edges, four `@property` percentages with their own delays, `:has()` with `[inert]`, container units, small script |
| 092 | Images | [Fairy light photos](designs/092-fairy-light-photos) | View Transitions API with `view-transition-name` and `view-transition-class`, photos on a curve with `calc()`, `em` as zoom, container units, small script |
| 093 | Text effects | [Bouncing text](designs/093-bouncing-text) | staggered CSS keyframes, animated `::after` underline, `translate`, pause with `:has()`, no JavaScript |
| 094 | Backgrounds | [Rising lights](designs/094-rising-lights) | one `@keyframes` with random custom properties, `::after` tails with `currentColor`, palettes with `:has()`, `oklch()` hue from the position, small script |
| 095 | Backgrounds | [Northern lights](designs/095-northern-lights) | a wave from negative `animation-delay`, separate `translate` and `scale` rhythms, `blur()`, `mix-blend-mode`, `@property` colors, `color-mix()`, inline SVG, small script |
| 096 | Menus | [Sidebar menu](designs/096-sidebar-menu) | animated grid columns, fading labels, icon tooltips, inline SVG, aria-expanded, hash navigation, small script |
| 097 | Effects | [Pocket sunshine](designs/097-pocket-sunshine) | 3D flap with rotate and backface-visibility, sequenced transitions, SVG flowers, transform-box, checkbox with :has(), no JavaScript |
| 098 | Login Pages | [Shy frog login](designs/098-shy-frog-login) | a hop from a sideways `transition` plus an up and down `@keyframes`, container units, `:has()` with `:valid`, eyes that follow the pointer, small script |
| 099 | Effects | [Snow globe](designs/099-snow-globe) | one `@property` number as weather with a fast and a slow `transition`, `cos()` and `sin()` orbits, `clamp()` for late flakes, `linear()` spring, inline SVG, small script |
| 100 | Areas | [Follow the line](designs/100-follow-the-line) | SVG stroke-dashoffset, measured path lengths, scroll progress with requestAnimationFrame, responsive curves, opening headings, inline SVG icons, small script |
| 101 | Login Pages | [Neon runaway login](designs/101-neon-runaway-login) | one `@property` number as power for all the neon, turning `conic-gradient()` border cut with `mask`, `:has()` with `:valid`, a button pushed by the pointer, small script |
| 102 | Effects | [Bubble wishes](designs/102-bubble-wishes) | layered radial and conic gradients, radial mask, pointer-controlled light, cos() and sin() droplets, pop and reset script |
| 103 | Sliders | [Next stop](designs/103-next-stop) | one `--place` number per photo, position and size with `clamp()` and `calc()`, container units, `inert`, swipe, small script |
| 104 | Inputs | [Rotary phone](designs/104-rotary-phone) | digits on a circle with `sin()` and `cos()`, SVG `mask` holes, `Math.atan2()` drag, Web Animations, small script |
| 105 | Effects | [Rising cubes](designs/105-rising-cubes) | isometric SVG polygons, pointer distance falloff, color-mix(), exponential easing, delayed ripple, requestAnimationFrame, keyboard control, small script |
| 106 | Cards | [Neon portraits](designs/106-neon-portraits) | @property angle, conic-gradient() circular borders, blurred pseudo-element glow, pause with :has(), no JavaScript |
| 107 | Effects | [Particle ring](designs/107-particle-ring) | SVG particles, polar home positions, spring and damping physics, local pointer repulsion, clockwise scattering point, requestAnimationFrame, small script |
| 108 | Areas | [For all](designs/108-for-all) | one huge circle as a moving curved panel, a `--side` number per slide, cut-out photos, text arriving line by line with `transition-delay`, `:has()`, `popover`, no JavaScript |
| 109 | Backgrounds | [Sleepless city](designs/109-sleepless-city) | windows from `conic-gradient()` tiles of different sizes (the cicada principle), `mask-composite`, one `--t` number for the sky, moon and lights, `sin()`, `color-mix()`, small script |
| 110 | Effects | [Next year](designs/110-next-year) | local-time Date arithmetic, automatic year rollover, clock-aligned updates, CSS grid number tiles, tabular numerals, existing forest photograph, small script |
| 111 | Sliders | [Pocket eclipse](designs/111-pocket-eclipse) | one @property number, derived light levels with max() and clamp(), color-mix(), masked conic corona, inline SVG landscape, native range, small script |
| 113 | Lists | [Keeper's list](designs/113-keepers-list) | `atan2()` aims the beam, one animated `@property` number, light per row with `max()` and `clamp()`, `:has()` finds the next job, `mask` waves, no JavaScript |
| 114 | Cards | [Rolled-up stories](designs/114-rolled-up-stories) | `interpolate-size` for `height: auto`, a paper roll from two gradients that turns with `background-position`, `scroll-snap` on phones, `:has()`, no JavaScript |
| 112 | Text effects | [Video letters](designs/112-video-letters) | SVG text mask on a video, editable word, local Pexels city clip, poster fallback, offscreen pause, reduced motion, small script |
| 115 | Lists | [Stitched list](designs/115-stitched-list) | one SVG path for box, tick and line, a moving part with `stroke-dasharray`, stitches from a striped `mask`, needle on `offset-path`, CSS counter, no JavaScript |
| 116 | Text effects | [The tide](designs/116-the-tide) | animated `shape-outside` and `clip-path` with the same `polygon()`, `shape-margin`, wet sand from a delayed copy, no JavaScript |
| 117 | Areas | [Slanted escape](designs/117-slanted-escape) | skewY() on pseudo-element backgrounds, tan() for the diagonal cut, upright content, local mountain photo, anchor scrolling, no JavaScript |
| 118 | Buttons | [Matchbox share](designs/118-matchbox-share) | tray and flame opened with `:has()`, checkbox, radios and a reset button, `visibility` for the tab order, `@keyframes` flame, no JavaScript |
| 119 | Images | [Since 1926](designs/119-since-1926) | slider value in CSS with `view-timeline` on the thumb and `timeline-scope`, `@property`, photo `filter`, year from a CSS counter, no JavaScript |
| 122 | Cards | [Contact reveal](designs/122-contact-reveal) | icon scale and background transitions, max-height reveal, centred flex column, checkbox with :has(), responsive grid, inline SVG, no JavaScript |
| 120 | Errors | [Missed stop](designs/120-missed-stop) | `background-clip: text` with five moving layers, parallax with `background-position`, `@property` night color, SVG tiles, no JavaScript |
| 121 | Errors | [Mended plate](designs/121-mended-plate) | one SVG plate reused with `<use>` and `clip-path`, `@starting-style`, gold seams with `stroke-dashoffset`, `:has()`, no JavaScript |
| 123 | Errors | [Last light](designs/123-last-light) | photo in the digits with `background-clip: text`, animated `background-size`, gradient in the colors of the photo, no JavaScript |
| 124 | Buttons | [Crossing lines](designs/124-crossing-lines) | opposing transform origins, pseudo-element borders, hover and keyboard focus, reduced motion, no JavaScript |
| 125 | Images | [Pocket views](designs/125-pocket-views) | `scroll-snap`, `view-timeline` for size and light, `::scroll-button()`, `::scroll-marker`, `scroll-initial-target`, no JavaScript |
| 126 | Images | [Fine print](designs/126-fine-print) | halftone dots from a `radial-gradient()` and `contrast()`, ink and paper with `mix-blend-mode`, `@property` dot size, no JavaScript |
| 127 | Buttons | [Recessed toggle](designs/127-recessed-toggle) | native checkbox switch, inset shadows, transform, :has(), reduced motion, no JavaScript |
| 128 | Buttons | [Snake border](designs/128-snake-border) | SVG pathLength, stroke-dasharray, animated stroke-dashoffset, pause with :has(), reduced motion, no JavaScript |
| 129 | Cards | [Desk plans](designs/129-desk-plans) | prices that count with an `@property` integer and a CSS counter, `subgrid` rows, `:has()` with radio buttons, no JavaScript |
| 130 | Inputs | [Paint deck](designs/130-paint-deck) | customizable `<select>` with `appearance: base-select` and `::picker(select)`, fan with `sibling-index()`, `@starting-style`, no JavaScript |
| 131 | Buttons | [Reverse fill](designs/131-reverse-fill) | changing transform-origin, scaleX fill, pseudo-element, keyboard focus, reduced motion, no JavaScript |
| 132 | Buttons | [Travelling gaps](designs/132-travelling-gaps) | pseudo-element border gaps, skewX, opposite position transitions, keyboard focus, reduced motion, no JavaScript |
| 133 | Buttons | [Contact split](designs/133-contact-split) | border-radius and scale transitions, SVG icons, inert options, aria-expanded, pointer and keyboard events, small script |
| 134 | Areas | [Ink weather](designs/134-ink-weather) | liquid from `blur()` and `contrast()`, `mix-blend-mode: difference` and `multiply`, relative colors with `rgb(from …)`, canvas drops with swirls, small script |
| 135 | Menus | [Gliding menu](designs/135-gliding-menu) | moving `anchor-name`, `anchor()` and `anchor-size()` transitions, a million-second delay that remembers a place, `:has()`, small script |
| 136 | Backgrounds | [Bubble drift](designs/136-bubble-drift) | layered gradients, masked soap film, staggered translate and scale, pause control, visibility observer, reduced motion |
| 137 | Effects | [Square echo](designs/137-square-echo) | staggered rotate animation, alternating layers, :has() pause, responsive sizing, reduced motion, no JavaScript |
| 138 | Buttons | [Glow switch](designs/138-glow-switch) | native checkbox switch, :has(), per-letter opacity and blur transitions, reversed delays, reduced motion, no JavaScript |
| 139 | Buttons | [Ticket punch](designs/139-ticket-punch) | @property length, repeating radial mask, tear-away transform, stamp transition, aria-pressed, small script |
| 140 | Effects | [Spotlight notes](designs/140-spotlight-notes) | radial-gradient overlay, local pointer coordinates, keyboard movement, size range, checkbox toggle, small script |
| 141 | Login Pages | [Diagonal login](designs/141-diagonal-login) | lower-corner hinges, rotate and skew transforms, staggered form reveal, inert panels, focus management, local form demo |
| 142 | Lists | [Coral choices](designs/142-coral-choices) | native radio group, :has(), circular clip-path fill, custom indicator, focus-visible, reduced motion, no JavaScript |
| 143 | Buttons | [Prism launch](designs/143-prism-launch) | layered gradient border, diagonal shine, hover lift, active scale, keyboard focus, reduced motion, no JavaScript |
| 144 | Password Check | [Black silk](designs/144-black-silk) | canvas silk from bent waves and two lamps, `mix-blend-mode: multiply` dye, one `@property` color for silk, field and bar, a check for easy passwords, small script |
| 145 | Lists | [Concert season](designs/145-concert-season) | `scroll-state(stuck: top)` and `scroll-state(scrollable: bottom)` container queries, sticky months, `clip-path` bar, no JavaScript |
| 146 | Cards | [Social portrait](designs/146-social-portrait) | @property animated portrait ring, coral hover styles, semantic statistics, native contact popover, reduced motion, no JavaScript |
| 147 | Login Pages | [Golden ribbon login](designs/147-golden-ribbon-login) | ribbons from one SVG path and one `@property` number, `clip-path` halves behind and in front of the glass, sparks on `offset-path: border-box`, small script |
| 148 | Textareas | [Red pencil](designs/148-red-pencil) | CSS Custom Highlight API with `::highlight()`, `contenteditable="plaintext-only"`, small script |
| 149 | Text effects | [Forest reveal](designs/149-forest-reveal) | sticky scene, scroll-driven circle clip, photo text, requestAnimationFrame, responsive radius, reduced motion |
| 150 | Backgrounds | [Star map](designs/150-star-map) | stars from `clip-path: polygon()`, random way and turn in custom properties, lines with `atan2()`, `light-dark()`, small script |
| 151 | Progress Bar | [Flight path](designs/151-flight-path) | `offset-path: shape()` that fits every width, one `@property` number for plane, sky and dots, time from CSS counters with `round()`, small script |
| 152 | Backgrounds | [Stardust trail](designs/152-stardust-trail) | pointer path interpolation, polygon stars, CSS fade and drift, color input, pause, keyboard drawing, bounded particles |
| 153 | Menus | [Four horizons](designs/153-four-horizons) | pill from a second copy cut with `clip-path: inset()`, two `@property` numbers with `min()` and `max()`, photo parallax, `:has()`, no JavaScript |
| 154 | Inputs | [Quiet shelf](designs/154-quiet-shelf) | view transitions with `match-element` and `view-transition-class`, `writing-mode`, books drawn with gradients, small script |
| 155 | Cards | [Lifted escapes](designs/155-lifted-escapes) | image lift and scale, expanding cards, checkbox pinning with :has(), native popovers, responsive grid, no JavaScript |
| 156 | Errors | [Off the map](designs/156-off-the-map) | contour lines from an SVG filter with `feTurbulence`, `feComponentTransfer` and `feMorphology`, CSS colors with `flood-color`, trail in a `mask`, no JavaScript |
| 157 | Cards | [Airlock](designs/157-airlock) | door plates from `clip-path: polygon()`, one style query `@container style()` for the open state, planets from gradients, checkbox, no JavaScript |
| 158 | Menus | [Curve tabs](designs/158-curve-tabs) | moving outside curves, icon translation, CSS pseudo-elements, accessible vertical tabs, small script |
| 159 | Loaders | [Bouncing ball](designs/159-bouncing-ball) | `animation-direction: alternate` with `ease-out` as gravity, `scale` squash, shadow in a pseudo-element, pause with `:has()`, no JavaScript |
| 160 | Sliders | [Zellige](designs/160-zellige) | `corner-shape: superellipse()` with one `@property` number, opposite shapes with `calc()`, `oklch(from …)` glaze, wave from `transition` delays, small script |
| 161 | Password Check | [Code sequence](designs/161-code-sequence) | Single native OTP input, CSS Grid, animated `@property` progress, replayable shake, radial-gradient success ripple and staggered checkmarks |
| 162 | Loaders | [Spinner arc](designs/162-spinner-arc) | SVG `pathLength`, animated `stroke-dasharray` and `stroke-dashoffset`, rotation, pause with `:has()`, no JavaScript |
| 163 | Loaders | [Bouncing dots](designs/163-bouncing-dots) | one shared keyframe, staggered `animation-delay`, `translate`, pause with `:has()`, no JavaScript |
| 164 | Loaders | [Pulse rings](designs/164-pulse-rings) | `scale` and `opacity`, negative `animation-delay`, elements stacked in one grid cell, pause with `:has()`, no JavaScript |
| 165 | Loaders | [Indeterminate bar](designs/165-indeterminate-bar) | animated `clip-path: inset()` with `round`, pause with `:has()`, no JavaScript |
| 166 | Loaders | [Skeleton shimmer](designs/166-skeleton-shimmer) | one element, six `mask` layers, moving `background-position`, pause with `:has()`, no JavaScript |
| 167 | Loaders | [Orbit loader](designs/167-orbit) | sizes and speeds from one `--i` number with `calc()`, rotation, pseudo-elements, pause with `:has()`, no JavaScript |
| 168 | Loaders | [Equalizer bars](designs/168-equalizer-bars) | animated `height`, uneven delays with `calc()`, `:nth-child()`, pause with `:has()`, no JavaScript |
| 169 | Loaders | [Square morph](designs/169-square-morph) | animated `border-radius` and `rotate`, pause with `:has()`, no JavaScript |
| 170 | Loaders | [Liquid fill](designs/170-liquid-fill) | `@property` integer with a CSS counter, turning `border-radius` shape, `mix-blend-mode: difference`, pause with `:has()`, no JavaScript |
| 171 | Loaders | [Dot grid wave](designs/171-dot-grid-wave) | CSS grid, diagonal `animation-delay`, `scale` and `opacity`, pause with `:has()`, no JavaScript |
| 172 | Loaders | [Infinity trail](designs/172-infinity-trail) | SVG `pathLength`, `stroke-dasharray`, animated `stroke-dashoffset`, pause with `:has()`, no JavaScript |
| 173 | Loaders | [Flipping square](designs/173-flipping-square) | `perspective()`, `rotateX()` and `rotateY()` in one keyframe, pause with `:has()`, no JavaScript |
| 174 | Loaders | [Gradient ring](designs/174-gradient-ring) | `conic-gradient()`, radial `mask`, round head in a pseudo-element, pause with `:has()`, no JavaScript |
| 175 | Loaders | [Typing dots](designs/175-typing-dots) | staggered `animation-delay`, `translate` and `opacity`, `clip-path` bubble tail, pause with `:has()`, no JavaScript |
| 176 | Loaders | [Spoke spinner](designs/176-spoke-spinner) | `rotate` with `calc()` around a far `transform-origin`, staggered fade, pause with `:has()`, no JavaScript |
| 177 | Loaders | [Percent bar](designs/177-percent-bar) | `@property` integer, CSS counter, gradient `background-size`, pause with `:has()`, no JavaScript |
| 178 | Loaders | [Chasing squares](designs/178-chasing-squares) | one `translate` keyframe with rests, negative `animation-delay`, pause with `:has()`, no JavaScript |
| 179 | Loaders | [Text shimmer](designs/179-text-shimmer) | `background-clip: text`, moving `background-position`, pause with `:has()`, no JavaScript |
| 180 | Loaders | [Battery charge](designs/180-battery-charge) | `steps()` with `jump-none`, `repeating-linear-gradient()` as a `mask`, `clip-path: inset()`, pause with `:has()`, no JavaScript |
| 181 | Images | [Image ring](designs/181-image-ring) | SVG `feDisplacementMap` lens with a separate bend for red, green and blue, `clip-path: shape()` with one `--puff` number, polar positions, requestAnimationFrame, script |
| 183 | Menus | [Canopy glass](designs/183-canopy-glass) | `backdrop-filter`, pointer-following radial gradient, animated `::details-content`, collapsible sidebar, small script |
| 184 | Textareas | [Midnight typewriter](designs/184-midnight-typewriter) | `feTurbulence` with `feDiffuseLighting` as metal and paper, rough ink with `feDisplacementMap`, `perspective()` keys, `translate` in `ch` units, small script |
| 185 | Buttons | [Backlit glass](designs/185-backlit-glass) | `backdrop-filter`, a `::before` gem that grows and turns, `corner-shape: bevel`, `color-mix()`, no script |
| 186 | Backgrounds | [Sunlit pool](designs/186-sunlit-pool) | WebGL 2, light rays bent by waves (caustics), refraction, mipmap blur, script |
| 187 | Images | [Behind the veil](designs/187-behind-the-veil) | `:checked`, sibling selectors, animated `filter: blur()`, native checkbox, no JavaScript |
| 188 | Images | [Split exposure](designs/188-split-exposure) | `clip-path: polygon()`, shared `min()` and `calc()` endpoints, `backdrop-filter`, CSS color grades, native range, small script |
| 189 | Images | [Postcard deck](designs/189-postcard-deck) | overlapping flex items, negative margins, general sibling selector (`~`), `translate`, `:has()`, no JavaScript |
| 190 | Sliders | [Pinhole](designs/190-pinhole) | `animation-timeline: scroll()`, an animated `@property` radius in `clip-path: circle()`, `hypot()`, `animation-range` per photo, no JavaScript |
| 191 | Progress Bar | [Slow burn](designs/191-slow-burn) | WebGL 2 shader with layered noise, text in a canvas texture, native range, script |
| 192 | Inputs | [Aperture](designs/192-aperture) | `@property` percentage and angle, `clip-path: polygon()`, `repeating-conic-gradient()`, native radio inputs, `:has()`, no JavaScript |
| 193 | Images | [Threaded photographs](designs/193-threaded-photographs) | CSS strip offsets with container units, randomized transforms, `aria-pressed`, staggered transitions, small script |
| 194 | Sliders | [Turning view](designs/194-turning-view) | 3D turn with `view-timeline`, `timeline-scope` for the light behind, `scroll-snap`, small script |
| 195 | Text effects | [Raking light](designs/195-raking-light) | WebGL 2 shader with ray-marched shadows, distance field as the depth of the letters, editable word, script |
| 196 | Cards | [Corner bloom](designs/196-corner-bloom) | a growing disc with the same gradient as its card, one style query `@container style()` for the open state, `:has()` with a checkbox, no JavaScript |
| 197 | Images | [Cyanotype](designs/197-cyanotype) | canvas brush with separate bristles, blue print with `globalCompositeOperation`, paper from `feTurbulence` and `feDiffuseLighting`, script |
| 198 | Cards | [Indigo cards](designs/198-indigo-cards) | gradient pseudo-element opacity, `currentColor` CSS icons, `:has()`, native checkboxes, no JavaScript |
| 199 | Errors | [Light painting](designs/199-light-painting) | canvas ribbons on Catmull-Rom curves, glow from shrunken copies, mirrored water in strips, pointer painting, script |
| 200 | Inputs | [Floor call](designs/200-floor-call) | CSS gradient mechanics, custom-property travel distance and duration, sequenced door transitions, asynchronous floor requests, small script |
| 201 | Cards | [Loose orbits](designs/201-loose-orbits) | turning rings from eight-value `border-radius`, `mix-blend-mode: screen`, container units, `:has()` with a checkbox, no JavaScript |
| 202 | Cards | [Open window](designs/202-open-window) | aligned image layers, `clip-path: inset()`, animated opacity, `:has()`, native checkboxes, no JavaScript |
| 203 | Cards | [Paper curl](designs/203-paper-curl) | registered `@property` number, gradient highlights, angled blurred shadow, `:has()`, native checkboxes, no JavaScript |
| 204 | Backgrounds | [Soap film](designs/204-soap-film) | WebGL 2 flow kept in a floating point texture, thin-film interference color per wavelength, pointer stirring, script |
| 205 | Cards | [Any width](designs/205-any-width) | three layouts with `@container`, photos and panels moved by the View Transitions API, `view-transition-class`, small script |
| 206 | Textareas | [Sealed note](designs/206-sealed-note) | `clip-path: polygon()`, envelope flap with `rotateX()`, sequenced transitions, `inert`, small script |
| 207 | Cards | [After hours team](designs/207-after-hours-team) | two-color gradient border, blurred glow, `grid-template-rows: 0fr` to `1fr`, image filters, native checkboxes, no JavaScript |
| 208 | Lists | [Gliding queue](designs/208-gliding-queue) | View Transitions API with stable row names, DOM sorting, animated segmented control, reduced-motion fallback, small script |
| 209 | Cards | [Quarter turn team](designs/209-quarter-turn-team) | 90-degree `rotateX()`, two adjacent 3D faces, shared `translateZ()` depth, native checkboxes, no JavaScript |
| 210 | Cards | [Kitchen tickets](designs/210-kitchen-tickets) | two layers in one grid cell that slide apart, torn paper from a `conic-gradient()` mask, `:has()` with a checkbox, no JavaScript |
| 211 | Password Check | [Ferrofluid](designs/211-ferrofluid) | WebGL 2 net of points lifted into hexagonal spikes, mirrored studio lamps, spring movement, a check for easy passwords, script |
| 212 | Sliders | [Activity brush](designs/212-activity-brush) | two overlapping native range inputs, custom thumbs, CSS selection window, dynamic total, range constraint logic, small script |
| 213 | Buttons | [Soft signal](designs/213-soft-signal) | neumorphic raised and inset shadows, opacity transitions, `drop-shadow()`, CSS icons, native radio buttons, no JavaScript |
| 214 | Scrollbars | [Descent](designs/214-descent) | a vertical range input as the scrollbar, WebGL 2 water with light rays and marine snow, daylight that loses red first, keyboard, script |
| 215 | Buttons | [Soft press](designs/215-soft-press) | one `@property` number behind four `box-shadow` layers, a lamp that follows the pointer, `color-mix()`, colors with `:has()`, small script |
| 216 | Errors | [Link restored](designs/216-link-restored) | CSS gradients for cable hardware, width transition, animated signal and ripple, local state sequencing, small script |

Stair loader is inspired by [Stair Loading CSS Animation](https://www.youtube.com/watch?v=f-MXxR6JT_8) by Amazing Techno Tutorials, with its own code and design.

Photo stack cards is inspired by [Pure CSS Image Stack Animation on Hover](https://www.youtube.com/watch?v=qt6CawNORnk) by Divinector, with its own code and design.

Shine team cards is inspired by [Team Section Design / Shiny Image Hover Effect](https://www.youtube.com/watch?v=B2FiJsxUWZ8) by Divinector, with its own code and design.

Table for four is inspired by [Responsive Box Model Web Design Using CSS Flexbox](https://www.youtube.com/watch?v=u5llIESEPqA) by Online Tutorials, with its own code and design.

Kind words is inspired by [Bootstrap Testimonial Carousel](https://www.youtube.com/watch?v=3L7KxnTu5tk) by Divinector, with its own code and design.

Center reveal cards is inspired by [Awesome Image Hover Effect with Overlay Animation](https://www.youtube.com/watch?v=1scUseo0Vj8) by Divinector, with its own code and design.

Ghost text is inspired by [Ghost Text / CSS Text Hover Effects](https://www.youtube.com/watch?v=K1KXTOYxUrU&t=24s) by Online Tutorials, with its own code and design.

Coming soon loader is inspired by [CSS Loading Animation](https://www.youtube.com/watch?v=reziB_uiegg) by Amazing Techno Tutorials, with its own code and design.

Snake border loader is inspired by [CSS3 Snake Border Loading Animation Effects 2](https://www.youtube.com/watch?v=jt4dOkrtaxw) by Online Tutorials, with its own code and design.

Liquid loader is inspired by [Liquid Loader Animation Effects Using CSS & SVG](https://www.youtube.com/watch?v=v3VDVbVdP0w&t=16s) by Online Tutorials, with its own code and design.

Crescent loader is inspired by [Simple Preloader Animation using HTML & CSS](https://www.youtube.com/watch?v=L_eF5U41zYQ) by Divinector, with its own code and design.

Foldout menu is inspired by [Dropdown Menu on hover Animation](https://www.youtube.com/watch?v=R02cQoihgfQ&t=6s) by Divinector, with its own code and design.

Designs work by keyboard and touch, and respect `prefers-reduced-motion`. Each one supports dark and light mode through `color-scheme` and `light-dark()`.

Social reveal is inspired by [Social Media Buttons With Cool Hover Effect Using Only HTML & CSS](https://www.youtube.com/watch?v=bxyxuLwTRPY&t=13s) by DarkCode, with its own code and design.

Liquid login is inspired by [Liquid Login Form Animation](https://www.youtube.com/shorts/hnqKqj1rNUE) by CodeByGaurav, with its own code and design.

Rising lights is inspired by [Javascript Animated Background](https://www.youtube.com/watch?v=2ldPznczgYg&t=447s) by Online Tutorials, with its own code and design.

Bouncing text is inspired by [Animated Text using only HTML and CSS](https://www.youtube.com/shorts/p8tdyHU_sBY) by DarkCode, with its own code.

Sidebar menu is inspired by [Amazing Sidebar Menu using HTML CSS JAVASCRIPT](https://www.youtube.com/shorts/9fmd3ie7Khc) by DarkCode, with its own code and design.

Pocket sunshine is an original CSS experiment.

Shy frog login is inspired by [Runaway Login Button](https://www.youtube.com/shorts/-bBryH82sNU) by CodeByGaurav, with its own code and design.

Neon runaway login is inspired by [Runaway Login Button](https://www.youtube.com/shorts/-bBryH82sNU) by CodeByGaurav, with its own code.

Follow the line is inspired by [ScrollTrigger Taught This SVG Path to Snake Down the Page Without Ever Losing Your Place (GSAP)](https://www.youtube.com/watch?v=PTD7t7IUE0Q) by Codegrid, with its own code and design, without external animation libraries.

Bubble wishes is an original CSS experiment.

Next stop is inspired by [How To Create Responsive Image Slider In HTML CSS & Javascript](https://www.youtube.com/watch?v=lrONTkMdSOg&t=34s) by Online Tutorials, with its own code and design.

Rising cubes is inspired by [Awesome Cubes Animation using CSS & Javascript](https://www.youtube.com/watch?v=NyBCJaqde-I&t=25s) by Online Tutorials, with its own code and a pointer-following lift.

Neon portraits is inspired by [CSS Circular gradient border Animation](https://www.youtube.com/watch?v=vOJchzZn3vY) by Divinector, with its own code and existing project portraits.

Particle ring is inspired by [CSS JS Animation Effects](https://www.youtube.com/watch?v=oLHBW8NgkW8&t=22s) by Online Tutorials, with its own code, local hover scattering and a clockwise motion control.

For all is inspired by [How to Create a Responsive Website using HTML and CSS](https://www.youtube.com/watch?v=aQ8E42ihDMg) by Divinector, with its own code and design.

Sleepless city is an original CSS experiment.

Next year is inspired by [Countdown to New Year 2020](https://www.youtube.com/watch?v=AbmVRYZ_AwE) by Online Tutorials, with its own code and an automatic target year.

Pocket eclipse is an original CSS experiment.

Rolled-up stories is inspired by [Show and Hide Parts of Content with JQuery](https://www.youtube.com/watch?v=nJloybcYhLE) by Divinector, with its own code and design.

Keeper's list is an original CSS experiment.

Video letters is inspired by [How to Place VIDEO inside Text](https://www.youtube.com/watch?v=S1LyYnyqRRs) by Online Tutorials, with its own code. The default footage shows people walking through Times Square, by [Arbab Naseebullah Kasi on Pexels](https://www.pexels.com/video/people-walking-in-the-streets-in-the-center-of-a-city-3863156/), under the [Pexels License](https://www.pexels.com/license/). The local excerpt has no audio. The original [MDN CC0 flower sample](https://github.com/mdn/interactive-examples/tree/main/live-examples/media/cc0-videos) remains as an alternative; source details are in the media folder.

Stitched list is inspired by [CSS3 Creative Check List](https://www.youtube.com/watch?v=paivur01Z78) by Online Tutorials, with its own code and design.

The tide is an original CSS experiment.

Slanted escape is inspired by [How to make Skewed / Slanted div using HTML and CSS](https://www.youtube.com/watch?v=DlUV97e51uc&t=7s) by Divinector, with its own code and an existing project photograph.

Matchbox share is inspired by [Animated Share Button Using Only HTML & CSS](https://www.youtube.com/watch?v=uiBwb1MoRno) by DarkCode, with its own code and design.

Since 1926 is an original CSS experiment. It uses the mountain photo from Next stop.

Contact reveal is inspired by [Responsive Contact Info Section Using HTML & CSS](https://www.youtube.com/watch?v=7uEqQx4S50E&t=13s) by DarkCode, with its own code and inline SVG icons.

Missed stop and Last light are inspired by [Create a 404 Error Page Using HTML & CSS](https://www.youtube.com/watch?v=wFXAjxpnD7c) by DarkCode, with their own code and design. Last light uses the mountain photo from Picture reel.

Mended plate is an original CSS experiment.

Crossing lines is inspired by [CSS button hover animation | Creative button Animation Effects](https://www.youtube.com/watch?v=3Ie7m1sLs8w) by Divinector, with its own code. The social labels reproduce the reference as a visual demo.

Pocket views is inspired by [3D Swipe Slider Using Materialize](https://www.youtube.com/watch?v=-4m8bhSZgww) by Online Tutorials, with its own code and design. It uses photos from earlier designs.

Fine print is an original CSS experiment. It uses the statue photo from For all.

Recessed toggle is inspired by [Checkbox design using HTML and CSS](https://www.youtube.com/watch?v=WNMAS-dAclI&t=12s) by Divinector, with its own code.

Snake border is inspired by [SVG Creative Button Animation Effects | CSS Snake Border Animation](https://www.youtube.com/watch?v=7DEGDqhjyrM) by Online Tutorials, with its own code.

Desk plans is inspired by [Bootstrap 4 pricing table](https://www.youtube.com/watch?v=PoqQJoZHfZA) by Divinector, with its own code and design.

Paint deck is an original CSS experiment.

Reverse fill is inspired by [Reverse Direction Button Hover Effects](https://www.youtube.com/watch?v=3zTa2RgrXyk) by Online Tutorials, with its own code.

Travelling gaps is inspired by [Button With Awesome Hover Effects Using HTML & CSS](https://www.youtube.com/watch?v=SP0wAmjbaQ4) by DarkCode, with its own code.

Contact split is inspired by [Awesome Social Media Icon hover effect using HTML CSS](https://www.youtube.com/watch?v=u6KvM0m3a8U) by Divinector, with its own code and inline icons. Contact choices are local demonstrations.

Ink weather is inspired by [Building the Most Satisfying Cursor Trail on the Web](https://www.youtube.com/watch?v=6QDdUm6eISE) by Codegrid, with its own code and design.

Gliding menu is an original CSS experiment.

Bubble drift is inspired by [Css Bubbles | Css animation Transition | cool css effects](https://www.youtube.com/watch?v=TRSpd5-U2v8) by Amazing Techno Tutorials, with its own code and CSS bubble artwork.

Square echo is inspired by [CSS Creative Shape Animation Effects](https://www.youtube.com/watch?v=4iP2m68x-gs) by Online Tutorials, with its own code.

Glow switch is inspired by [CSS Fading Text Animation Effects](https://www.youtube.com/watch?v=DmZ228AmKDQ) by Online Tutorials, with its own code and greeting.

Ticket punch is an original CSS experiment.

Spotlight notes is inspired by [Spotlight Effect using CSS & Javascript](https://www.youtube.com/watch?v=IF2pmBLXZMM&t=14s) by Online Tutorials, with its own code and text.

Diagonal login is inspired by [Modern Login & Signup Form UI](https://www.youtube.com/shorts/F8g1SVoJKHc) by CodeByGaurav, with its own code and responsive layout.

Coral choices is inspired by [Amazing Custom Radio Button](https://www.youtube.com/watch?v=ik7r3QqZhUg&t=11s) by DarkCode, with its own code.

Prism launch is inspired by [Modern Button Design - Simple Yet Powerful!](https://www.youtube.com/watch?v=5ySY33epzcQ&t=24s) by Online Tutorials, with its own code.

Social portrait is inspired by [Amazing Profile Card Using Only HTML & CSS](https://www.youtube.com/shorts/OUjklv3bawA) by DarkCode, with its own code. It reuses Elena’s portrait from Neon portraits and the mountain photo from Greetings from.

Black silk is inspired by [Password Strength Checker Using HTML, CSS & JavaScript](https://www.youtube.com/watch?v=e7er2jHNlTc) by CodeByGaurav, with its own code and design.

Concert season is an original CSS experiment.

Golden ribbon login is inspired by [Modern Login Form UI](https://www.youtube.com/shorts/CygPI8tULyw) by CodeByGaurav, with its own code and design.

Red pencil is an original CSS experiment.

Forest reveal is inspired by [Javascript Scroll Animation](https://www.youtube.com/watch?v=b1K62QlQdMU) by Online Tutorials, with its own code. The photograph is [Forest sunrise](https://commons.wikimedia.org/wiki/File:Forest_sunrise.jpg) by Peter Heeling, available under [CC0](https://creativecommons.org/publicdomain/zero/1.0/).

Star map is inspired by [CSS Javascript Animation Effects](https://www.youtube.com/watch?v=-IEVSd9p7X8) by Online Tutorials, with its own code and design.

Flight path is an original CSS experiment.

Stardust trail is inspired by [CSS Javascript Animation Effects](https://www.youtube.com/watch?v=-IEVSd9p7X8) by Online Tutorials, with its own code and CSS stars.

Lifted escapes is inspired by [CSS Animated Responsive Cards Hover Effects](https://www.youtube.com/watch?v=udthFXwj69I&t=14s) by Online Tutorials, with its own code and existing project photos. Its woodland photo is [Forest sunrise](https://commons.wikimedia.org/wiki/File:Forest_sunrise.jpg) by Peter Heeling (CC0), reused from Forest reveal.

Four horizons is inspired by [Modern Navbar Links](https://www.youtube.com/shorts/DUG8P-JdVaw) by CodeByGaurav, with its own code and design. It uses photos from Foggy window, Next stop and Next year.

Quiet shelf is an original CSS experiment.

Curve tabs is inspired by [Sidebar Tab Navigation Menu using CSS & Javascript](https://www.youtube.com/watch?v=YHK7lEtU4iY) by Online Tutorials, with its own code and inline icons.

Airlock is inspired by [Simple CSS Sci-Fi Card and Hover Effect](https://www.youtube.com/watch?v=ThpW4JfbfLA) by Online Tutorials, with its own code and design.

Off the map is an original CSS experiment.

The twenty loaders from Bouncing ball to Battery charge (159 and 162 to 180) are inspired by [20 Amazing CSS Loaders Animation](https://www.youtube.com/shorts/J0p869ovvlc) by CodeByGaurav, with its own code.

Image ring is inspired by [I Put a Magnifying Bubble Inside a Three.js Image Gallery](https://www.youtube.com/watch?v=48Qfm2A5gxo) by Codegrid, with its own code and without Three.js.

Midnight typewriter is an original CSS experiment.

Zellige is an original CSS experiment.

Code sequence is inspired by [Modern OTP Code Input UI](https://www.youtube.com/shorts/28rr0LVaGg4), with its own code and visual design. Verification is local demonstration only.

Canopy glass is inspired by [Glassmorphism Sidebar Menu](https://www.youtube.com/shorts/_bartQYcsOI) by CodeByGaurav, with its own code and visual design. It reuses the CC0 [Forest sunrise](https://commons.wikimedia.org/wiki/File:Forest_sunrise.jpg) photograph by Peter Heeling from Forest reveal.

Backlit glass is inspired by [CSS Glowing Glassmorphism Button Hover Effects 02](https://www.youtube.com/watch?v=uy_CWEn3weo) by Online Tutorials, with its own code and visual design.

Sunlit pool is an original WebGL experiment.

Behind the veil is inspired by [Cover and Uncover an image Using Only HTML & CSS](https://www.youtube.com/watch?v=iH2ZJNRCgOY&t=15s) by DarkCode, with its own code and visual design. It reuses the cabin image from Next stop.

Split exposure is an original CSS experiment. It reuses the mountain valley photograph from Next stop.

Postcard deck is inspired by [CSS Image Hover Effect | HTML & CSS](https://www.youtube.com/watch?v=NqgcPW8uLuA&t=8s) by DarkCode, with its own code and visual design. It reuses photographs from Next stop.

Pinhole is inspired by [Scroll based Slider using CSS & Javascript](https://www.youtube.com/watch?v=0BYBmfj1uXQ) by Online Tutorials, with its own code and without JavaScript. It reuses photographs from Next stop.

Slow burn is an original WebGL experiment.

Aperture is an original CSS experiment.

Threaded photographs is inspired by [Unbelievable Awesome Image Effects using CSS & Javascript](https://www.youtube.com/watch?v=ed-O20GD1ds&t=35s) by Online Tutorials, with its own code and visual design. It reuses photographs from Next stop.

Turning view is inspired by [Animated Images Slider Using Swiper.js](https://www.youtube.com/watch?v=uFBPXDWXOJs&t=14s) by DarkCode, with its own code and without Swiper.js. It reuses photographs from Image ring, Next stop and Four horizons.

Raking light is an original WebGL experiment.

Corner bloom is inspired by the first effect in [Top CSS and jQuery Effects | August 2019](https://www.youtube.com/watch?v=Jly-SCQ-Smw) by Online Tutorials, with its own code and design.

Cyanotype is an original canvas experiment. It reuses photographs from Four horizons, Image ring and Next stop.

Indigo cards is inspired by [Css Box Hover Effects](https://www.youtube.com/watch?v=8VyrTKHhlk8) by Amazing Techno Tutorials, with its own code and visual design.

Floor call is an original CSS experiment.

Light painting is an original canvas experiment. It reuses the mountain photograph from Next stop.

Loose orbits is inspired by [CSS3 Creative Div Box Design | CSS Animation Effects](https://www.youtube.com/watch?v=Gempe3O_yZk) by Online Tutorials, with its own code and design.

Open window is inspired by [CSS Image Hover Overlay Effect](https://www.youtube.com/watch?v=zq0sziaurb4) by Divinector, with its own code and visual design. It reuses photographs from Next stop.

Paper curl is inspired by [Content Box Hover with Box Shadow Effect](https://www.youtube.com/watch?v=xATz4QILYJ4) by Divinector, with its own code and visual design.

Soap film is an original WebGL experiment.

Any width is inspired by [CSS3 Responsive Card UI Design Using Media Queries](https://www.youtube.com/watch?v=rcmZvWW5tAM) by Online Tutorials, with its own code and design. It reuses photographs from Weekend plans, Fairy light photos and Image ring.

Sealed note is an original CSS experiment.

After hours team is inspired by [Responsive Card UI Design With Hover Effects](https://www.youtube.com/watch?v=RPFfpG0SvV0) by Online Tutorials, with its own code and visual design. It reuses portraits from Shine team cards.

Gliding queue is an original CSS experiment.

Quarter turn team is inspired by [3d perspective team section design](https://www.youtube.com/watch?v=1p12B-qcmj8&t=10s) by Divinector, with its own code and visual design. It reuses portraits from Meet the team.

Kitchen tickets is inspired by [CSS Card Hover Effects | Html & CSS](https://www.youtube.com/watch?v=EZqhWu8GJ6U) by Online Tutorials, with its own code and design. It reuses photographs from The Flip Side.

Ferrofluid is an original WebGL experiment.

Activity brush is an original CSS experiment with sample activity data.

Soft signal is inspired by [CSS Neumorphism Radio Buttons UI Design](https://www.youtube.com/watch?v=sJcAgWkjMt4) by Online Tutorials, with its own code and visual design.

Descent is an original WebGL experiment.

Soft press is inspired by [CSS Neumorphism Button Hover Effects | CSS3 Soft Button UI](https://www.youtube.com/watch?v=rvFlpssSj2c) by Online Tutorials, with its own code and design.

Link restored is an original CSS experiment and simulates a connection locally.

## Run it

Open `index.html` in a browser. Each design also opens on its own from its folder.

## Folders

- `index.html`: the front page with the list of sections
- `sections/`: one page for each section
- `designs/`: one folder for each design, with its own HTML, CSS, images and script
- `style.css` and `theme.js`: the gallery's own look and its dark / light button

## Add a design

1. Create `designs/217-name/` with its own `index.html` and `style.css`.
2. In the section page (for example `sections/buttons.html`), copy one `<article>` and change the folder name, number (`code-001`), title, text and HTML code. The popup reads the CSS straight from the design's `style.css`.
3. Update the design count on the front page, and add a row to the table above.

## Open a new section

1. Copy `sections/buttons.html`, rename it (for example `sections/tables.html`), and change its title, heading and designs.
2. In the main `index.html`, copy one line of the list and change the link, name and count.
