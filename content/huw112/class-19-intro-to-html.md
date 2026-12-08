---
publish: true
course: huw112
type: classnotes
title: Class 19 — Intro to HTML
term: Fall 2026
date: 2026-12-01T00:00:00.000Z
order: 19
slug: class-19-intro-to-html
---
### Agenda

- Discussion: websites vs. apps
- Inspiration: personal sites
- Neocities signup + HTML tutorial
- Break
- Neocities guide + working time
- Assignment 4 and Final Project overview

### Discussion

- What is a website?
	- https://publicannouncement.org/2022/a-website-is-a-machine-you-leave-outside/
- Why make a website? Who owns your page on Instagram? Who owns a site you host yourself?
- Is Instagram a website? Where do you open it: a browser, an app, both?
- How do you browse the internet?
	- https://sadgrl.online/guides/surf/


### Tutorial: Neocities

Neocities is free web hosting. You write the code, upload it, and it's live at your own web address (`yourname.neocities.org`). You can upload up to 1GB of assets also (images, no video for the free plan).

1. Sign up at neocities.org. Personal or school email is fine.
2. Do the tutorial: https://neocities.org/tutorial/html/
   - HTML is the content and structure of a page (headings, paragraphs, images, links).
   - CSS is how it looks (fonts, colors, layout). You'll meet it after the basics.
3. Before you leave: your site is live, and you've changed something on your `index.html` and seen it update.

### Assignment 4: Portfolio

Build a Neocities website that shows all three of your assignments: poster, comic / photo essay, animation. We'll build on today's tutorial on Thursday.

### Splash page template

A starter `index.html` for your Neocities site: header image, custom font, linktree-style links, placeholders for your assignments, a background image, a glow effect, and a spot for your own uploaded images.

- Preview and view source: [/huw112/splash-template/index.html](/huw112/splash-template/index.html)
- Copy the whole file into your Neocities `index.html`, then search it for `CHANGE`.
- To use your own images: make an `images` folder on Neocities, upload your files into it, then point `src="images/yourfile.jpg"` at them.
- Swap the glow by changing `--glow` at the top of the `<style>`.

### Final Project

Revise assignment 2 (comic / photo essay) or 3 (animation). Pick one:

- **Improve it:** change or improve at least two things. Examples:
  - Add another transition to your animation.
  - Add 3 frames to your photo essay.
  - Make the text in your photo essay easier to read.
- **Redo it:** make assignment 2 or 3 again with a different subject.
