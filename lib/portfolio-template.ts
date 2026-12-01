// Pure functions that turn the generator's settings into one self-contained
// index.html (HTML + CSS + comments). Shared by the live preview and the copy/download output.

export type GoogleFont = {
  name: string;
  category: "sans" | "serif" | "mono" | "display" | "handwriting";
  // Weights to request. Single-weight display fonts must request none.
  weights: "400;700" | "";
};

export const FONTS: GoogleFont[] = [
  { name: "Inter", category: "sans", weights: "400;700" },
  { name: "DM Sans", category: "sans", weights: "400;700" },
  { name: "Space Grotesk", category: "sans", weights: "400;700" },
  { name: "Work Sans", category: "sans", weights: "400;700" },
  { name: "Poppins", category: "sans", weights: "400;700" },
  { name: "Montserrat", category: "sans", weights: "400;700" },
  { name: "Rubik", category: "sans", weights: "400;700" },
  { name: "Oswald", category: "sans", weights: "400;700" },
  { name: "Lora", category: "serif", weights: "400;700" },
  { name: "Playfair Display", category: "serif", weights: "400;700" },
  { name: "Merriweather", category: "serif", weights: "400;700" },
  { name: "Libre Baskerville", category: "serif", weights: "400;700" },
  { name: "Fraunces", category: "serif", weights: "400;700" },
  { name: "IBM Plex Mono", category: "mono", weights: "400;700" },
  { name: "Space Mono", category: "mono", weights: "400;700" },
  { name: "Courier Prime", category: "mono", weights: "400;700" },
  { name: "Bebas Neue", category: "display", weights: "" },
  { name: "Archivo Black", category: "display", weights: "" },
  { name: "Abril Fatface", category: "display", weights: "" },
  { name: "Press Start 2P", category: "display", weights: "" },
  { name: "Pacifico", category: "handwriting", weights: "" },
  { name: "Caveat", category: "handwriting", weights: "400;700" },
  { name: "Permanent Marker", category: "handwriting", weights: "" },
];

const CATEGORY_FALLBACK: Record<GoogleFont["category"], string> = {
  sans: "sans-serif",
  serif: "serif",
  mono: "monospace",
  display: "sans-serif",
  handwriting: "cursive",
};

export type Project = {
  label: string; // nav + section label, e.g. "Poster"
  title: string;
  description: string;
  image: string;
  link: string;
};

export type PortfolioConfig = {
  siteName: string;
  tagline: string;
  statementTitle: string;
  statement: string;
  headingFont: string;
  bodyFont: string;
  navPosition: "top" | "sidebar";
  headerHeight: "small" | "medium" | "large";
  logo: string;
  headerImage: string;
  backgroundImage: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  projects: Project[];
};

export const DEFAULT_CONFIG: PortfolioConfig = {
  siteName: "Your Name",
  tagline: "HUW 112 Intro to New Media · LaGuardia Community College",
  statementTitle: "About",
  statement: "Something about yourself and what you learned in this class.",
  headingFont: "Space Grotesk",
  bodyFont: "Inter",
  navPosition: "top",
  headerHeight: "medium",
  logo: "",
  headerImage: "",
  backgroundImage: "",
  bgColor: "#ffffff",
  textColor: "#171717",
  accentColor: "#ff4d00",
  projects: [
    {
      label: "Poster",
      title: "Assignment 1: Poster",
      description: "One or two sentences: what is it, and what were you trying to say?",
      image: "",
      link: "",
    },
    {
      label: "Comic / Essay",
      title: "Assignment 2: Mini-Comic or Photo Essay",
      description: "One or two sentences: what story does it tell?",
      image: "",
      link: "",
    },
    {
      label: "Animation",
      title: "Assignment 3: Animation",
      description: "One or two sentences: what moves, and why?",
      image: "",
      link: "",
    },
    {
      label: "Final Project",
      title: "Final Project: A Redo",
      description:
        "Which assignment did you redo, and what did you change or improve this time?",
      image: "",
      link: "",
    },
  ],
};

// Fallback filenames shown in the final HTML when a student hasn't filled a field in.
const DEFAULT_IMAGE_PATHS = [
  "images/poster.jpg",
  "images/comic.jpg",
  "images/animation.jpg",
  "images/final.jpg",
];

const HEADER_HEIGHT = { small: "30vh", medium: "45vh", large: "70vh" } as const;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Safe inside a CSS url("...") string.
function cssUrl(s: string): string {
  return s.replace(/[\\"\n\r]/g, "");
}

function slug(i: number): string {
  return ["assignment-1", "assignment-2", "assignment-3", "final-project"][i];
}

function findFont(name: string): GoogleFont {
  return FONTS.find((f) => f.name === name) ?? FONTS[0];
}

function fontQuery(f: GoogleFont): string {
  const family = f.name.replace(/ /g, "+");
  return f.weights ? `family=${family}:wght@${f.weights}` : `family=${family}`;
}

export function googleFontsHref(names: string[]): string {
  const unique = [...new Set(names)].map(findFont);
  return `https://fonts.googleapis.com/css2?${unique.map(fontQuery).join("&")}&display=swap`;
}

function placeholderImage(label: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="#e5e5e5"/><text x="400" y="260" font-family="sans-serif" font-size="32" fill="#737373" text-anchor="middle">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// Preview only (never in the copied file). Inside the generator's iframe, a bare "#about"
// link would resolve against the generator's own URL and load the generator again, so
// in-page links are scrolled manually and other links open in a new tab.
const PREVIEW_SCRIPT = `
  <script>
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a");
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (href.charAt(0) === "#") {
        e.preventDefault();
        var target = href.length > 1 ? document.getElementById(href.slice(1)) : null;
        (target || document.body).scrollIntoView({ behavior: "smooth" });
      } else {
        a.target = "_blank";
        a.rel = "noopener";
      }
    });
  </script>`;

export function buildHtml(cfg: PortfolioConfig, opts: { preview?: boolean } = {}): string {
  const { preview = false } = opts;
  const heading = findFont(cfg.headingFont);
  const body = findFont(cfg.bodyFont);
  const sidebar = cfg.navPosition === "sidebar";

  const logoHtml = cfg.logo.trim()
    ? `<img class="logo" src="${esc(cfg.logo.trim())}" alt="${esc(cfg.siteName)} logo">`
    : `<!-- LOGO: to add one, upload it to Neocities and uncomment the next line.
         <img class="logo" src="images/logo.png" alt="My logo"> -->`;

  const navLinks = [
    `<a href="#about">About</a>`,
    ...cfg.projects.map((p, i) => `<a href="#${slug(i)}">${esc(p.label)}</a>`),
  ]
    .map((l) => `        ${l}`)
    .join("\n");

  const cards = cfg.projects
    .map((p, i) => {
      const img = p.image.trim()
        ? p.image.trim()
        : preview
          ? placeholderImage(p.label)
          : DEFAULT_IMAGE_PATHS[i];
      const link = p.link.trim() || "#";
      return `      <!-- ${p.label.toUpperCase()}
           To swap: change the img src (your picture), the href (where "View" goes),
           and the text. Upload your image to Neocities first, then use its path. -->
      <article class="card" id="${slug(i)}">
        <img src="${esc(img)}" alt="${esc(p.title)}">
        <div class="card-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <a class="button" href="${esc(link)}">View project →</a>
        </div>
      </article>`;
    })
    .join("\n\n");

  const headerImageCss = cfg.headerImage.trim()
    ? `background-image: url("${cssUrl(cfg.headerImage.trim())}");`
    : `/* background-image: url("images/header.jpg"); */  /* ← to turn this on, delete the slash-star at the start and the star-slash at the end of the line */`;
  const pageImageCss = cfg.backgroundImage.trim()
    ? `background-image: url("${cssUrl(cfg.backgroundImage.trim())}");
  background-size: cover;
  background-attachment: fixed;`
    : `/* background-image: url("images/background.jpg"); */  /* ← to turn this on, delete the slash-star at the start and the star-slash at the end of the line */
  /* background-size: cover; */
  /* background-attachment: fixed; */`;

  const navCss = sidebar
    ? `/* ---------- NAVIGATION (sidebar layout) ----------
   A fixed column on the left. On narrow screens (phones) it
   turns into a normal bar across the top. */
.site-nav {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 14rem;
  padding: 2rem 1.5rem;
  background: var(--bg);
  border-right: 2px solid var(--text);
  overflow-y: auto;
  z-index: 10;
}
.site-nav .nav-name {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
  font-family: var(--heading-font);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
}
.site-nav .nav-links { display: flex; flex-direction: column; gap: 0.75rem; }
.site-nav a:not(.nav-name) { color: var(--text); text-decoration: none; }
.site-nav a:not(.nav-name):hover { color: var(--accent); text-decoration: underline; }
.page { margin-left: 14rem; }

@media (max-width: 700px) {
  .site-nav { position: static; width: auto; border-right: 0; border-bottom: 2px solid var(--text); }
  .site-nav .nav-links { flex-direction: row; flex-wrap: wrap; gap: 1rem; }
  .page { margin-left: 0; }
}`
    : `/* ---------- NAVIGATION (top layout) ----------
   A bar across the top that stays visible while you scroll. */
.site-nav {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 2rem;
  background: var(--bg);
  border-bottom: 2px solid var(--text);
}
.site-nav .nav-name {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--heading-font);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
}
.site-nav .nav-links { display: flex; flex-wrap: wrap; gap: 1.5rem; }
.site-nav a:not(.nav-name) { color: var(--text); text-decoration: none; }
.site-nav a:not(.nav-name):hover { color: var(--accent); text-decoration: underline; }`;

  return `<!DOCTYPE html>
<!--
  PORTFOLIO TEMPLATE
  Paste this whole file into your Neocities index.html.
  Everything is in one file: the HTML (what's on the page) and the CSS
  (how it looks, inside the <style> tag). Comments like this one explain
  each part and don't show up on the page.

  TO CHANGE THINGS:
    - Words:   edit the text between the tags (e.g. <h1>Your Name</h1>).
    - Images:  change the src="..." of an <img>, or the url("...") in the CSS.
    - Links:   change the href="..." of an <a>.
    - Colors / fonts: edit the variables at the top of the <style> tag.
  Upload your images to Neocities first, then use their paths (like images/poster.jpg).
-->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(cfg.siteName)} — Portfolio</title>

  <!-- GOOGLE FONTS: loads ${esc(heading.name)} (headings) and ${esc(body.name)} (body text).
       To use a different font, pick one at fonts.google.com, paste its <link> here,
       and update --heading-font / --body-font below. -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${googleFontsHref([cfg.headingFont, cfg.bodyFont])}">

  <style>
    /* ---------- SETTINGS ----------
       Change these first. Everything below uses them. */
    :root {
      --heading-font: "${heading.name}", ${CATEGORY_FALLBACK[heading.category]};
      --body-font: "${body.name}", ${CATEGORY_FALLBACK[body.category]};
      --bg: ${cfg.bgColor};          /* page / panel color */
      --text: ${cfg.textColor};        /* text color */
      --accent: ${cfg.accentColor};      /* buttons, links on hover, highlights */
    }

    /* ---------- LOGO ----------
       Sits next to your name in the top-left corner. Change height to resize it. */
    .logo { height: 2.5rem; width: auto; }

    /* ---------- BASE ---------- */
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: var(--body-font);
      font-size: 1.0625rem;
      line-height: 1.6;
      color: var(--text);
      background-color: var(--bg);
      /* PAGE BACKGROUND IMAGE: shows behind the content panels. */
      ${pageImageCss}
    }
    h1, h2, h3 { font-family: var(--heading-font); line-height: 1.15; margin: 0 0 0.75rem; }
    img { max-width: 100%; display: block; }

${navCss.replace(/^/gm, "    ")}

    /* ---------- HEADER / COVER ----------
       The big banner at the top. Change min-height to make it taller or shorter. */
    .cover {
      min-height: ${HEADER_HEIGHT[cfg.headerHeight]};
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 3rem 2rem;
      color: #fff;
      background-color: var(--accent);   /* shows if there's no cover image */
      ${headerImageCss}
      background-size: cover;
      background-position: center;
      /* The dark gradient keeps the white text readable on any picture. */
      box-shadow: inset 0 -12rem 8rem -6rem rgba(0, 0, 0, 0.55);
    }
    .cover h1 { font-size: clamp(2.5rem, 8vw, 5rem); }
    .cover p { margin: 0; font-size: 1.25rem; }

    /* ---------- CONTENT PANELS ---------- */
    .panel {
      max-width: 60rem;
      margin: 0 auto;
      padding: 3rem 2rem;
      background: var(--bg);
      scroll-margin-top: 4rem;   /* keeps the heading clear of the sticky top nav */
    }
    .panel h2 { font-size: 2rem; }

    /* ---------- PROJECT CARDS ----------
       A grid: cards sit side by side when there's room, and stack on phones. */
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
      gap: 2rem;
    }
    .card { border: 2px solid var(--text); background: var(--bg); scroll-margin-top: 5rem; }
    .card img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-bottom: 2px solid var(--text); }
    .card-body { padding: 1.25rem; }
    .card-body p { margin: 0 0 1rem; }
    .button {
      display: inline-block;
      padding: 0.5rem 1rem;
      color: #fff;
      background: var(--accent);
      text-decoration: none;
      font-weight: 700;
    }
    .button:hover { filter: brightness(0.85); }

    /* ---------- FOOTER ---------- */
    footer { text-align: center; padding: 2rem; font-size: 0.875rem; background: var(--bg); }
  </style>
</head>

<body>
  <!-- NAVIGATION: each link jumps to the section with the matching id="..." below. -->
  <nav class="site-nav">
    <!-- Top-left corner: your logo (optional) and name. Both link back to the top of the page. -->
    <a class="nav-name" href="#top">
      ${logoHtml}
      ${esc(cfg.siteName)}
    </a>
    <div class="nav-links">
${navLinks}
    </div>
  </nav>

  <div class="page" id="top">
    <!-- HEADER / COVER: your name and a one-line tagline over the cover image. -->
    <header class="cover">
      <h1>${esc(cfg.siteName)}</h1>
      <p>${esc(cfg.tagline)}</p>
    </header>

    <main>
      <!-- ABOUT: your statement about the purpose of this class and your work. -->
      <section class="panel" id="about">
        <h2>${esc(cfg.statementTitle)}</h2>
        <p>${esc(cfg.statement).replace(/\n\n+/g, "</p>\n        <p>")}</p>
      </section>

      <!-- WORK: one card per assignment. The last one is your Final Project (a redo). -->
      <section class="panel">
        <h2>Work</h2>
        <div class="grid">
${cards}
        </div>
      </section>
    </main>

    <footer>
      <!-- FOOTER: add your contact info or social links here. -->
      © ${esc(cfg.siteName)}
    </footer>
  </div>${preview ? PREVIEW_SCRIPT : ""}
</body>
</html>
`;
}
