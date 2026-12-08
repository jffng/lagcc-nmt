---
publish: false
course: huw112
type: classnotes
title: Class 20 — CSS and the Splash Page
term: Fall 2026
date: 2026-12-08T00:00:00.000Z
order: 20
slug: class-20-css-and-the-splash-page
---
### Agenda

- Check-in: is your Neocities site live?
- Demo: CSS in 15 minutes (using the splash page template)
- Break
- Working time: make the template yours
- Show your page to a neighbor

### Check-in

Open your Neocities site (`yourname.neocities.org`). If it loads, you're ready. If not, raise your hand first thing. We'll fix it together.

### Template

Start from the splash page template:

- Preview and view source: [/huw112/splash-template/index.html](/huw112/splash-template/index.html)
- Copy the whole file into your Neocities `index.html`, then save.
- Search the file for `CHANGE`. Those are the spots to edit first.

### Demo: CSS in 15 minutes

CSS is how a page looks. We'll change one thing at a time and watch the page update.

1. **Variables.** The `:root` block at the top holds the page's colors and fonts. Change `--glow` and `--accent` and see the whole page change.
2. **Fonts.** Pick a font at fonts.google.com, copy its `<link>`, and update `--font-heading` or `--font-body`.
3. **The box model.** `padding` is space inside a box, `margin` is space outside it. Change the numbers on `.link` and `.page`.
4. **Centering.** `max-width` plus `margin: 0 auto` centers a column. `text-align: center` centers the text inside.
5. **Glow.** `text-shadow` and `box-shadow` with `0 0` offsets and a blur make a glow. A bigger blur number is a bigger glow.
6. **Background image.** `background-image` and `background-size` tile a picture behind the page. Animated GIFs keep moving.

### Working time

Make the template yours. Aim for all of these before you leave:

- [ ] Your name and tagline
- [ ] A font you chose
- [ ] Colors and glow that fit your style
- [ ] A background image (tiled or one big picture)
- [ ] A header image of your own
- [ ] Your real links (replace the `#` and the example accounts)

Tips:

- Change one thing, save, refresh. If something breaks, undo the last change.
- Use your browser's Inspect tool (right-click, Inspect) to try a CSS value before you edit your file.
- Keep image file names lowercase with no spaces: `my-header.jpg`.

### Before you leave

Show your page to a neighbor on your phone. Does it look right? Does it scroll sideways? Fix one thing they notice.

### Next class

We'll add your assignments to the page. Bring your Poster, Comic / Photo Essay and Animation files, finished or not.
