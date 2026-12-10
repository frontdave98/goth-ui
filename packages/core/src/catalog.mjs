/** Component catalog. Class names here are the contract the MCP server exposes. */

export const components = [
  {
    name: "button",
    title: "Button",
    category: "core",
    priority: "P0",
    description: "A control or link with primary, secondary, outline, and ghost treatments.",
    classes: ["btn", "btn-primary", "btn-secondary", "btn-outline", "btn-ghost", "btn-sm", "btn-lg", "btn-block"],
    accessibility:
      "Label the control with its action. Use the disabled attribute for buttons that cannot be used. Do not put blackletter on a button. The visible edge uses the line color so the control stays clear of the page.",
    snippet: `<button class="btn btn-primary" type="button">Buy ticket</button>
<button class="btn btn-secondary" type="button">Save</button>
<button class="btn btn-outline" type="button">Details</button>
<button class="btn btn-ghost" type="button">Cancel</button>`,
  },
  {
    name: "card",
    title: "Card",
    category: "core",
    priority: "P0",
    description: "A surface for a title, copy, and actions. card-relic adds the theme frame. card-paper uses the paper palette.",
    classes: ["card", "card-body", "card-title", "card-actions", "card-relic", "card-paper"],
    accessibility:
      "Use a heading inside the card for the title. card-paper switches both the surface and the ink so text is not light-on-light or dark-on-dark.",
    snippet: `<article class="card card-relic">
  <div class="card-body">
    <h3 class="card-title">Limited pressing</h3>
    <p>Three hundred copies, numbered on the spine.</p>
    <div class="card-actions">
      <a class="btn btn-primary" href="#merch">View</a>
    </div>
  </div>
</article>`,
  },
  {
    name: "badge",
    title: "Badge",
    category: "core",
    priority: "P0",
    description: "A short status label. badge-sticker is the rotated sticker used on tour dates.",
    classes: ["badge", "badge-primary", "badge-secondary", "badge-outline", "badge-sticker"],
    accessibility:
      "Do not use color as the only status. Keep the words in the badge, for example Sold out.",
    snippet: `<span class="badge badge-outline">Tonight</span>
<span class="badge badge-primary">Live</span>
<span class="badge badge-sticker">Sold out</span>`,
  },
  {
    name: "input",
    title: "Input",
    category: "form",
    priority: "P0",
    description: "A labeled text field with hint and error slots.",
    classes: ["field", "label", "input", "field-hint", "field-error", "is-error"],
    accessibility:
      "Tie the label to the input with for and id. Set aria-invalid when there is an error, and point aria-describedby at the hint or the error.",
    snippet: `<div class="field">
  <label class="label" for="email">Email</label>
  <input class="input is-error" id="email" name="email" type="email" aria-invalid="true" aria-describedby="email-error" />
  <p class="field-error" id="email-error">Enter a valid email.</p>
</div>`,
  },
  {
    name: "select",
    title: "Select",
    category: "form",
    priority: "P0",
    description: "A labeled native select.",
    classes: ["field", "label", "select", "field-hint", "field-error", "is-error"],
    accessibility:
      "Use a real select element with a label. Do not replace it with a div that only looks like a menu.",
    snippet: `<div class="field">
  <label class="label" for="city">City</label>
  <select class="select" id="city" name="city">
    <option>Jakarta</option>
    <option>Berlin</option>
  </select>
</div>`,
  },
  {
    name: "navbar",
    title: "Navbar",
    category: "navigation",
    priority: "P0",
    description: "A responsive bar. The burger button toggles .is-open with behaviors.js.",
    classes: ["navbar", "navbar-brand", "navbar-menu", "navbar-burger", "navbar-burger-bars", "is-open"],
    accessibility:
      "The burger is a button with aria-expanded and aria-controls pointing at the menu. Include a visually hidden name such as Menu.",
    snippet: `<nav class="navbar">
  <a class="navbar-brand" href="#top">Hollow Choir</a>
  <button class="navbar-burger" type="button" aria-expanded="false" aria-controls="nav-menu">
    <span class="sr-only">Menu</span>
    <span class="navbar-burger-bars" aria-hidden="true"></span>
  </button>
  <div class="navbar-menu" id="nav-menu">
    <a href="#record">Record</a>
    <a href="#tour">Tour</a>
  </div>
</nav>`,
  },
  {
    name: "alert",
    title: "Alert",
    category: "feedback",
    priority: "P0",
    description: "A status message. The soft style keeps body ink on a surface; alert-solid fills the status color.",
    classes: ["alert", "alert-title", "alert-info", "alert-success", "alert-warning", "alert-danger", "alert-solid"],
    accessibility:
      "Put the status in text, not only in the border color. Use role=status for polite updates and role=alert for errors that need to be announced immediately.",
    snippet: `<div class="alert alert-danger" role="alert">
  <p class="alert-title">Sold out</p>
  <p>This date is no longer on sale.</p>
</div>`,
  },
  {
    name: "divider",
    title: "Ornamental divider",
    category: "ornament",
    priority: "P0",
    description: "A horizontal rule whose mark changes with the theme.",
    classes: ["divider-ornate"],
    accessibility: "Mark it as a separator and hide it from assistive tech when it is purely decorative.",
    snippet: `<div class="divider-ornate" role="separator" aria-hidden="true"></div>`,
  },
  {
    name: "modal",
    title: "Modal",
    category: "overlay",
    priority: "P1",
    description: "A native dialog. behaviors.js opens it with showModal, which traps focus and closes on Escape.",
    classes: ["modal", "modal-box", "modal-action"],
    accessibility:
      "Use a dialog element. Give it aria-labelledby pointing at the heading. Put the close control in a form with method=dialog so it works without script.",
    snippet: `<button class="btn btn-primary" type="button" data-open="ticket-dialog">Get tickets</button>
<dialog class="modal" id="ticket-dialog" aria-labelledby="ticket-title">
  <div class="modal-box">
    <h2 id="ticket-title">Jakarta</h2>
    <p>The Catacombs, 12 December.</p>
    <form method="dialog" class="modal-action">
      <button class="btn btn-ghost" type="submit">Close</button>
      <button class="btn btn-primary" type="submit">Continue</button>
    </form>
  </div>
</dialog>`,
  },
  {
    name: "tabs",
    title: "Tabs",
    category: "navigation",
    priority: "P1",
    description: "An ARIA tab pattern. behaviors.js wires arrow keys, Home, and End.",
    classes: ["tabs", "tablist", "tab", "tab-panel"],
    accessibility:
      "The tablist contains tabs. One tab is aria-selected. Inactive panels have the hidden attribute. Do not invent extra tab classes.",
    snippet: `<div class="tabs" data-tabs>
  <div class="tablist" role="tablist" aria-label="Record">
    <button class="tab" type="button" role="tab" id="tab-tracks" aria-controls="panel-tracks" aria-selected="true">Tracks</button>
    <button class="tab" type="button" role="tab" id="tab-notes" aria-controls="panel-notes" aria-selected="false" tabindex="-1">Notes</button>
  </div>
  <div class="tab-panel" role="tabpanel" id="panel-tracks" aria-labelledby="tab-tracks">Eight songs.</div>
  <div class="tab-panel" role="tabpanel" id="panel-notes" aria-labelledby="tab-notes" hidden>Recorded in a stone room.</div>
</div>`,
  },
  {
    name: "table",
    title: "Table",
    category: "core",
    priority: "P1",
    description: "A data table with an optional zebra stripe. Wrap it so narrow screens can scroll.",
    classes: ["table-wrap", "table", "table-zebra"],
    accessibility: "Use th with scope=col. Give the table a caption.",
    snippet: `<div class="table-wrap">
  <table class="table table-zebra">
    <caption class="sr-only">Set times</caption>
    <thead>
      <tr><th scope="col">City</th><th scope="col">Door</th></tr>
    </thead>
    <tbody>
      <tr><td>Jakarta</td><td>19:00</td></tr>
      <tr><td>Berlin</td><td>20:00</td></tr>
    </tbody>
  </table>
</div>`,
  },
  {
    name: "tracklist",
    title: "Tracklist",
    category: "signature",
    priority: "P1",
    description: "A numbered list of tracks with duration and a playing state.",
    classes: ["tracklist", "track", "track-num", "track-title", "track-duration", "track-state", "is-playing"],
    accessibility:
      "Use an ordered list. The playing row includes the word Playing, not only a color or a blinking mark. The blink stops under reduced motion.",
    snippet: `<ol class="tracklist">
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
</ol>`,
  },
  {
    name: "tour-card",
    title: "Tour date",
    category: "signature",
    priority: "P1",
    description: "A date, venue, city, and either a ticket link or a sold-out sticker.",
    classes: ["tour-card", "tour-date", "tour-month", "tour-day", "tour-venue", "tour-city", "tour-action"],
    accessibility:
      "Put a machine-readable datetime on the time element. Sold out is text in a badge, not a color alone.",
    snippet: `<article class="tour-card">
  <time class="tour-date" datetime="2026-12-12">
    <span class="tour-month">Dec</span>
    <span class="tour-day">12</span>
  </time>
  <div>
    <h3 class="tour-venue">The Catacombs</h3>
    <p class="tour-city">Jakarta</p>
  </div>
  <div class="tour-action">
    <span class="badge badge-sticker">Sold out</span>
  </div>
</article>`,
  },
  {
    name: "hero",
    title: "Hero",
    category: "signature",
    priority: "P1",
    description: "A large title block. The display face is only used on the title.",
    classes: ["hero", "hero-kicker", "hero-title", "hero-subtitle", "hero-actions"],
    accessibility:
      "The title is a heading. Keep it to a few words. Body copy in the subtitle uses the companion face, not blackletter.",
    snippet: `<header class="hero">
  <p class="hero-kicker">New record</p>
  <h1 class="hero-title">Hollow Choir</h1>
  <p class="hero-subtitle">A winter mass for electric guitar.</p>
  <div class="hero-actions">
    <a class="btn btn-primary" href="#record">Listen</a>
    <a class="btn btn-outline" href="#tour">Tour dates</a>
  </div>
</header>`,
  },
];

export const categories = [...new Set(components.map((item) => item.category))];
