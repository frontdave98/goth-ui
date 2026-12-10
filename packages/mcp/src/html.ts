export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export interface ScaffoldContent {
  bandName: string;
  album: string;
  blurb: string;
  city: string;
}

function shell(theme: string, title: string, fontsHref: string, body: string): string {
  const safeTitle = escapeHtml(title);
  const safeFonts = escapeHtml(fontsHref);
  return `<!DOCTYPE html>
<html lang="en" data-theme="${theme}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${safeTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${safeFonts}">
  <link rel="stylesheet" href="./styles.css">
</head>
<body>
  ${body}
  <script type="module">
    import { initGoth } from "goth-ui/behaviors.js";
    initGoth();
  </script>
</body>
</html>
`;
}

function navbar(bandName: string): string {
  const name = escapeHtml(bandName);
  return `<nav class="navbar">
    <a class="navbar-brand" href="#main">${name}</a>
    <button class="navbar-burger" type="button" aria-expanded="false" aria-controls="nav-menu">
      <span class="sr-only">Menu</span>
      <span class="navbar-burger-bars" aria-hidden="true"></span>
    </button>
    <div class="navbar-menu" id="nav-menu">
      <a href="#record">Record</a>
      <a href="#tour">Tour</a>
      <a href="#merch">Merch</a>
    </div>
  </nav>`;
}

export function scaffoldHtml(
  template: "band-landing" | "tour-page" | "merch-store",
  theme: string,
  fontsHref: string,
  content: ScaffoldContent,
): string {
  const band = escapeHtml(content.bandName);
  const album = escapeHtml(content.album);
  const blurb = escapeHtml(content.blurb);
  const city = escapeHtml(content.city);
  const nav = navbar(content.bandName);

  if (template === "tour-page") {
    return shell(
      theme,
      `${content.bandName} tour`,
      fontsHref,
      `${nav}
  <main id="main">
    <header class="hero">
      <p class="hero-kicker">On the road</p>
      <h1 class="hero-title">${band}</h1>
      <p class="hero-subtitle">${blurb}</p>
    </header>
    <div class="divider-ornate" role="separator" aria-hidden="true"></div>
    <section id="tour">
      <h2>Dates</h2>
      <div class="alert alert-info" role="status">
        <p class="alert-title">Doors</p>
        <p>Doors open one hour before the listed set time.</p>
      </div>
      <article class="tour-card">
        <time class="tour-date" datetime="2026-12-12">
          <span class="tour-month">Dec</span>
          <span class="tour-day">12</span>
        </time>
        <div>
          <h3 class="tour-venue">The Catacombs</h3>
          <p class="tour-city">${city}</p>
        </div>
        <div class="tour-action"><span class="badge badge-sticker">Sold out</span></div>
      </article>
      <article class="tour-card">
        <time class="tour-date" datetime="2026-12-19">
          <span class="tour-month">Dec</span>
          <span class="tour-day">19</span>
        </time>
        <div>
          <h3 class="tour-venue">Chapel of Noise</h3>
          <p class="tour-city">Berlin</p>
        </div>
        <div class="tour-action"><a class="btn btn-primary btn-sm" href="#tickets">Tickets</a></div>
      </article>
      <div class="table-wrap">
        <table class="table">
          <caption>Set times</caption>
          <thead><tr><th scope="col">City</th><th scope="col">Doors</th></tr></thead>
          <tbody>
            <tr><td>${city}</td><td>19:00</td></tr>
            <tr><td>Berlin</td><td>20:00</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>`,
    );
  }

  if (template === "merch-store") {
    return shell(
      theme,
      `${content.bandName} merch`,
      fontsHref,
      `${nav}
  <main id="main">
    <header class="hero">
      <p class="hero-kicker">Mail order</p>
      <h1 class="hero-title">${album}</h1>
      <p class="hero-subtitle">${blurb}</p>
    </header>
    <section id="merch">
      <article class="card card-relic">
        <div class="card-body">
          <h2 class="card-title">${album} LP</h2>
          <p>Numbered pressing of 300.</p>
          <span class="badge badge-sticker">Sold out</span>
        </div>
      </article>
      <article class="card">
        <div class="card-body">
          <h2 class="card-title">Tour poster</h2>
          <p>Screen print, ${city} date.</p>
          <div class="card-actions"><a class="btn btn-primary" href="#order">Order</a></div>
        </div>
      </article>
      <article class="card card-paper">
        <div class="card-body">
          <h2 class="card-title">Relic pin</h2>
          <p>Enamel, gold on black.</p>
          <div class="card-actions"><a class="btn btn-secondary" href="#order">Order</a></div>
        </div>
      </article>
    </section>
  </main>`,
    );
  }

  return shell(
    theme,
    `${content.bandName} — ${content.album}`,
    fontsHref,
    `${nav}
  <main id="main">
    <header class="hero">
      <p class="hero-kicker">New record</p>
      <h1 class="hero-title">${band}</h1>
      <p class="hero-subtitle">${blurb}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#record">Listen</a>
        <a class="btn btn-outline" href="#tour">Tour dates</a>
      </div>
    </header>
    <section id="record">
      <article class="card card-paper">
        <div class="card-body">
          <h2 class="card-title">${album}</h2>
          <ol class="tracklist">
            <li class="track is-playing">
              <span class="track-num">01</span>
              <span class="track-title">Procession of Ash <span class="track-state">Playing</span></span>
              <span class="track-duration">4:12</span>
            </li>
            <li class="track">
              <span class="track-num">02</span>
              <span class="track-title">Black Nave</span>
              <span class="track-duration">5:01</span>
            </li>
          </ol>
        </div>
      </article>
    </section>
    <div class="divider-ornate" role="separator" aria-hidden="true"></div>
    <section id="tour">
      <h2>Tour</h2>
      <article class="tour-card">
        <time class="tour-date" datetime="2026-12-12">
          <span class="tour-month">Dec</span>
          <span class="tour-day">12</span>
        </time>
        <div>
          <h3 class="tour-venue">The Catacombs</h3>
          <p class="tour-city">${city}</p>
        </div>
        <div class="tour-action"><span class="badge badge-sticker">Sold out</span></div>
      </article>
    </section>
    <section id="list">
      <form class="field">
        <label class="label" for="email">Mailing list</label>
        <input class="input" id="email" name="email" type="email" autocomplete="email">
        <p class="field-hint">One letter when the next date is posted.</p>
        <button class="btn btn-primary" type="button">Join</button>
      </form>
    </section>
  </main>`,
  );
}

export const SCAFFOLD_CSS = `@import "tailwindcss";\n@plugin "goth-ui";\n`;
