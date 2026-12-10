/** Small SVG marks and the shared grain tile. Encoded so the CSS stays quote-safe. */

function uri(svg) {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const GRAIN = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;

const GOTHIC_MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#000" d="M16 1.5c-4.2 6.2-7.2 10.4-7.2 16.2a7.2 7.2 0 0 0 14.4 0c0-5.8-3-10-7.2-16.2z"/><rect x="14.6" y="16" width="2.8" height="14" fill="#000"/></svg>`;

const BAND_MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><polygon fill="#000" points="16,1.5 19.8,11.2 30.2,11.2 21.8,17.4 25,27.6 16,21.6 7,27.6 10.2,17.4 1.8,11.2 12.2,11.2"/></svg>`;

const VINTAGE_MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 32"><circle cx="32" cy="16" r="4" fill="#000"/><circle cx="12" cy="16" r="2" fill="#000"/><circle cx="52" cy="16" r="2" fill="#000"/><rect x="16" y="15.2" width="12" height="1.6" fill="#000"/><rect x="36" y="15.2" width="12" height="1.6" fill="#000"/></svg>`;

const NOIR_MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="14" y="2" width="4" height="28" fill="#000"/><rect x="2" y="14" width="28" height="4" fill="#000"/></svg>`;

function dividerMask(markSize) {
  return [
    `linear-gradient(#000 0 0) left center / calc(50% - 1.7rem) 1px no-repeat`,
    `linear-gradient(#000 0 0) right center / calc(50% - 1.7rem) 1px no-repeat`,
    `var(--ornament-mark) center / ${markSize} no-repeat`,
  ].join(", ");
}

function vintageDividerMask() {
  return [
    `linear-gradient(#000 0 0) left 38% / calc(50% - 2rem) 1px no-repeat`,
    `linear-gradient(#000 0 0) left 62% / calc(50% - 2rem) 1px no-repeat`,
    `linear-gradient(#000 0 0) right 38% / calc(50% - 2rem) 1px no-repeat`,
    `linear-gradient(#000 0 0) right 62% / calc(50% - 2rem) 1px no-repeat`,
    `var(--ornament-mark) center / 3.2rem 1.4rem no-repeat`,
  ].join(", ");
}

export const grainUri = uri(GRAIN);

export const marks = {
  gothic: uri(GOTHIC_MARK),
  band: uri(BAND_MARK),
  vintage: uri(VINTAGE_MARK),
  noir: uri(NOIR_MARK),
};

export const dividerMasks = {
  gothic: dividerMask("1.7rem 1.7rem"),
  band: dividerMask("1.6rem 1.6rem"),
  vintage: vintageDividerMask(),
  noir: dividerMask("1.35rem 1.35rem"),
};
