# Product requirements

> The product name is **Goth UI**. This document was written under the working name "Requiem UI" and is kept as the original planning record. Implementation choices are in [DECISIONS.md](../DECISIONS.md).


# Requiem UI — Concept & PRD

> Status: **Draft v0.1** · 10 Des 2026 · Owner: Dave (Frontdave) · Nama kerja: **Requiem UI** (nama final masih open decision, lihat §15)
> Dokumen ini planning saja. Belum ada kode repo.

---

## 1. Konsep & posisi

**Requiem UI** adalah plugin component-class untuk **Tailwind CSS v4**, gayanya mirip DaisyUI: lo tinggal pakai class semantik seperti `btn`, `card`, `badge`, lalu ganti tema lewat `data-theme`. Bedanya, seluruh sistemnya bertema **gothic**: ornamen, tekstur, dan tipografi dengan karakter kuat, bukan tema generik yang tinggal ganti warna.

Dua pembeda utama:

1. **Tema dengan karakter.** Empat tema dasar untuk segmen yang jarang dilayani design system: gothic, band, vintage, noir.
2. **MCP server di repo yang sama.** AI coding tool (Cursor, Claude, dll.) bisa membaca daftar komponen, token, dan contoh kode langsung dari design system ini, jadi tidak ngarang nama class sendiri.

### Kenapa gothic?

- Banyak situs band, game indie horror, tattoo studio, dan barbershop ingin tampilan gelap dan dramatis, tapi biasanya bikin dari nol dengan CSS custom.
- Design system besar umumnya bergaya netral/modern. Tema gelapnya biasanya hanya versi "dark mode" dari tampilan yang sama.
- Niche yang tajam lebih mudah dikenali dan dibahas komunitas. Cocok juga sebagai bahan konten.

### Perbandingan singkat (kualitatif)

| | DaisyUI | shadcn/ui | Requiem UI |
|---|---|---|---|
| Bentuk | Plugin Tailwind, class semantik | Kumpulan komponen React yang di-copy ke project | Plugin Tailwind v4, class semantik |
| Tema | Banyak tema umum | Satu sistem token, dikustom sendiri | Empat tema berkarakter kuat, bisa diturunkan |
| Fokus | Serba guna | Aplikasi React | Situs ekspresif: band, horror, tattoo, kafe/bar |
| Framework | Framework-agnostic | React | Framework-agnostic (HTML + class) |
| Dukungan AI | — | — | MCP server resmi |

Catatan: tabel ini perbandingan arah desain, bukan benchmark. Requiem UI bukan pengganti DaisyUI atau shadcn, tapi pilihan untuk kasus yang mereka tidak fokus.

---

## 2. Goals & non-goals

### Goals

- Plugin Tailwind v4 dengan class semantik yang ringkas dan konsisten.
- Empat tema dasar berkualitas, plus cara mudah membuat tema turunan lewat CSS variable.
- Komponen signature untuk situs band: tracklist, tour-date card, hero.
- MCP server yang dirilis bareng, versinya selalu sama dengan design system.
- Aksesibel secara default: kontras teks minimal 4.5:1, focus state terlihat, hormati `prefers-reduced-motion`.
- Open source (MIT), dokumentasi dengan live theme switcher, dan satu contoh situs band lengkap.
- Dependency minimal dan bebas CVE yang diketahui (lihat §8).

### Non-goals (v1)

- Bukan library komponen React/Vue/Svelte. Hanya HTML + class (komponen framework bisa jadi proyek lain nanti).
- Bukan pengganti Tailwind. Tailwind v4 adalah peer dependency.
- Tidak mendukung Tailwind v3.
- Tidak membuat tema terang generik. Tema ada empat segmen itu saja.
- Tidak menyalin kode atau struktur internal DaisyUI. Implementasi ditulis sendiri.
- Tidak menyediakan font self-hosted bawaan di paket core (font diambil dari Google Fonts oleh pengguna, lihat §4).
- Belum ada Figma kit, builder visual, atau CLI di v1.

---

## 3. Target user & use case

| Segmen | Contoh | Kebutuhan utama |
|---|---|---|
| Band & musisi | Situs band, halaman tur, merch, tracklist album | Hero poster, tour-date card, tracklist, badge "SOLD OUT" |
| Game indie / horror | Landing page game, devlog, press kit | Tema gelap dramatis, ornamen, tipografi display |
| Tattoo studio | Portofolio, booking, flash sheet | Tema noir/vintage, galeri, form |
| Barbershop | Layanan, harga, booking | Tema vintage, label ala apotek jadul |
| Kafe / bar | Menu, event, reservasi | Tema vintage atau noir, tabel menu, divider ornamen |
| Kreator & konten | Link-in-bio, portofolio, blog | Tema siap pakai, mudah diturunkan |
| Developer pakai AI | Cursor/Claude bikin landing page | MCP: scaffold halaman, token benar |

Contoh use case:

- Gitaris bikin situs band dalam sehari: `scaffold_page` band landing, ganti teks, deploy.
- Studio tattoo mengambil tema noir, lalu `create_theme` untuk menurunkan versi dengan aksen merah.
- Developer meminta Cursor "buat halaman tur pakai Requiem UI". Cursor memanggil MCP, mengambil komponen `tour-date`, dan menghasilkan kode dengan class yang valid.

---

## 4. Theme specs

Semua hex di bawah adalah **saran awal**, bisa berubah saat implementasi. Rasio kontras dihitung untuk pasangan teks/latar yang tercantum (WCAG, target teks ≥ 4.5:1).

### 4.1 Gothic

Hitam pekat, merah darah, emas kusam. Judul blackletter, ornamen jendela katedral dan lengkungan gothic.

| Token | Hex | Catatan |
|---|---|---|
| `--color-base-100` (bg) | `#0B0709` | |
| `--color-base-200` (surface) | `#150D10` | |
| `--color-base-300` (border) | `#3A1F26` | dekoratif |
| `--color-base-content` | `#E8DFD0` | 15.16:1 di atas bg |
| `--color-muted` | `#B9AD9F` | 9.10:1 di atas bg |
| `--color-primary` (blood) | `#8E1B2B` | teks `#F5EDE0` di atasnya 7.72:1; jangan dipakai sebagai teks di atas bg (2.23:1) |
| `--color-accent` (gold) | `#C2A25A` | 8.21:1 di atas bg, dipakai juga untuk focus ring |
| `--color-danger-text` | `#E0707E` | 6.47:1 di atas bg |

- **Font:** display `UnifrakturMaguntia` (blackletter, dipakai hanya untuk judul besar) atau `Pirata One` (lebih terbaca); heading/body `Cinzel` untuk heading kecil, body pakai serif atau sans yang terbaca.
- **Ornamen:** border lengkung gothic (arch), sudut berbentuk jendela katedral, divider ornamen.
- **Tekstur:** vignette halus, noise sangat tipis (opsional).

### 4.2 Band

Poster gig metal/punk. Font tebal dan kasar, tekstur fotokopi, kertas sobek, badge mirip stiker.

| Token | Hex | Catatan |
|---|---|---|
| `--color-base-100` | `#121212` | |
| `--color-base-200` | `#1E1E1E` | |
| `--color-paper` | `#E9E4D4` | untuk panel "kertas"; teks `#111111` 14.85:1 |
| `--color-base-content` | `#F2EFE6` | 16.29:1 di atas bg |
| `--color-muted` | `#B8B4A8` | 9.04:1 di atas bg |
| `--color-primary` (sticker red) | `#C8200E` | teks putih 5.72:1 |
| `--color-secondary` (sticker yellow) | `#FFD60A` | teks `#111111` 13.38:1 |
| `--color-accent-text` | `#FF5A3C` | 6.05:1 di atas bg |

- **Font:** display `Rubik Wet Paint`, `Metal Mania`, atau `Permanent Marker` (pilih satu untuk judul); `Bebas Neue` atau `Oswald` untuk label/heading; body sans yang terbaca.
- **Tekstur:** foto-kopi (noise + halftone), tepi kertas sobek (clip-path), tape/sticker.
- **Cocok untuk:** halaman tur, merch, tracklist.

### 4.3 Vintage

Kertas sepia, serif cetakan lama, garis ornamen, kartu seperti label apotek jadul.

| Token | Hex | Catatan |
|---|---|---|
| `--color-base-100` (paper) | `#EFE3C8` | |
| `--color-base-200` | `#E3D2AC` | teks `#2B1D12` 10.94:1 |
| `--color-base-content` | `#2B1D12` | 12.81:1 di atas paper |
| `--color-muted` | `#5A3A1E` | 8.01:1 di atas paper |
| `--color-primary` (oxblood) | `#7A1F1F` | 8.07:1 di atas paper; teks `#F5EBD3` di atasnya 8.67:1 |
| `--color-secondary` (verdigris) | `#3E5C4F` | 5.79:1 di atas paper |
| `--color-rule` | `#8A6A3B` | hanya untuk garis dekoratif (3.92:1), bukan teks |

- **Font:** `IM Fell English` (body/heading cetakan lama), `Playfair Display` atau `Cormorant Garamond` sebagai alternatif, `IM Fell DW Pica` untuk label kecil.
- **Ornamen:** garis ganda, sudut ornamen, label apotek (border berlapis), tekstur kertas halus.

### 4.4 Noir

Hitam putih kontras tinggi, film grain, bayangan diagonal seperti tirai venetian, font mesin tik. Rasa berkas detektif.

| Token | Hex | Catatan |
|---|---|---|
| `--color-base-100` | `#0A0A0A` | |
| `--color-base-200` | `#1A1A1A` | teks `#F2F2F2` 15.55:1 |
| `--color-base-content` | `#F2F2F2` | 17.68:1 di atas bg |
| `--color-muted` | `#A8A8A8` | 8.33:1 di atas bg |
| `--color-primary` | `#F2F2F2` | tombol putih, teks `#0A0A0A` 17.68:1 |
| `--color-accent` (spot red) | `#B3121F` | teks `#F2F2F2` 6.21:1; hanya sebagai satu aksen |
| `--color-accent-text` | `#FF4B57` | 6.03:1 di atas bg |

- **Font:** `Special Elite` (typewriter) untuk heading dan label, `Courier Prime` atau `Cutive Mono` untuk body, `Old Standard TT` sebagai serif pendamping.
- **Efek:** film grain (CSS/SVG noise), bayangan diagonal (repeating-linear-gradient), dibuat opsional dan mati saat `prefers-reduced-motion`.

### 4.5 Font (diverifikasi ada di Google Fonts, 10 Des 2026)

`UnifrakturMaguntia`, `Pirata One`, `Cinzel`, `IM Fell English`, `IM Fell DW Pica`, `Special Elite`, `Rubik Wet Paint`, `Metal Mania`, `Permanent Marker`, `Bebas Neue`, `Oswald`, `Playfair Display`, `Cormorant Garamond`, `Courier Prime`, `Cutive Mono`, `Old Standard TT`. Semua dicek lewat endpoint CSS Google Fonts (HTTP 200). Lisensi per font (umumnya SIL OFL) tetap dicek ulang sebelum rilis, lihat §14.

---

## 5. Component inventory

| Komponen | Prioritas | Catatan |
|---|---|---|
| button (`btn`) | P0 | variant primary/secondary/ghost/outline, size, state |
| card (`card`) | P0 | termasuk varian `card-relic` (ornamen) |
| badge (`badge`) | P0 | termasuk varian sticker untuk tema band |
| input / select (`input`, `select`) | P0 | label, error, disabled |
| navbar (`navbar`) | P0 | responsive |
| alert (`alert`) | P0 | info/success/warning/danger, kontras aman |
| ornamental divider (`divider-ornate`) | P0 | tiap tema punya ornamen sendiri |
| modal (`modal`) | P1 | fokus terkunci, ESC menutup (pola HTML `dialog`) |
| tabs (`tabs`) | P1 | pola ARIA tabs |
| table (`table`) | P1 | |
| tracklist (`tracklist`) | P1 signature | nomor, judul, durasi, state "playing" |
| tour-date card (`tour-card`) | P1 signature | tanggal, venue, kota, status (tiket/sold out) |
| hero (`hero`) | P1 signature | poster/judul besar, CTA |
| textarea, checkbox, radio, toggle | P2 | |
| footer, breadcrumb, pagination | P2 | |
| gallery/lightbox | P2 | |
| merch card | P2 | |

Catatan: P0 sudah cukup untuk menunjukkan tema; signature components jadi pembeda dan harus masuk v1.

---

## 6. Token architecture & naming

Prinsip: **semua nilai visual adalah CSS variable**. Komponen hanya membaca variable. Tema = kumpulan nilai variable di bawah selector `[data-theme="..."]`.

Kelompok token:

- Warna: `--color-base-100/200/300`, `--color-base-content`, `--color-muted`, `--color-primary`, `--color-secondary`, `--color-accent`, `--color-danger/warning/success/info` (+ varian `-content`)
- Bentuk: `--radius-box`, `--radius-field`, `--radius-badge`
- Border: `--border-width`, `--border-style`
- Font: `--font-display`, `--font-heading`, `--font-body`, `--font-mono`
- Tekstur & efek: `--texture-grain`, `--texture-paper`, `--ornament-divider`, `--shadow-style`
- Motion: `--motion-flicker` (bisa dimatikan)

Contoh API class:

```html
<html data-theme="gothic">
  <button class="btn btn-primary">Beli Tiket</button>
  <article class="card card-relic">
    <h3 class="card-title">Edisi Terbatas</h3>
    <span class="badge badge-sticker">SOLD OUT</span>
  </article>
  <div class="divider-ornate"></div>
</html>
```

Konvensi nama:

- Komponen: `btn`, `card`, `badge`, dst.
- Modifier: `btn-primary`, `btn-outline`, `btn-lg`.
- Tema memakai variable yang sama, jadi komponen tidak perlu tahu tema aktif.
- Ornamen spesifik tema lewat variable (`--ornament-*`), bukan class per tema.

Cara menurunkan tema:

```css
[data-theme="gothic-violet"] {
  /* mewarisi semua token gothic, ganti yang perlu */
  --color-primary: #5B2A86;
  --color-accent: #C2A25A;
}
```

Aturan: tema turunan wajib lolos `check_contrast` sebelum dirilis.

### Aksesibilitas (berlaku semua tema)

- Teks minimal **4.5:1** (teks besar minimal 3:1); elemen UI/non-teks minimal 3:1. Warna dekoratif ditandai dan tidak dipakai untuk teks.
- Focus ring terlihat di semua komponen interaktif (default memakai warna aksen yang kontras).
- Efek grain/flicker mati saat `prefers-reduced-motion: reduce`.
- Blackletter hanya untuk judul besar, tidak untuk paragraf atau tombol kecil.

---

## 7. MCP server spec

Paket terpisah (`packages/mcp`) di monorepo yang sama, versi dirilis bareng core supaya isinya selalu sinkron. Data komponen/token dihasilkan dari source yang sama dengan core (single source of truth), bukan ditulis dua kali.

**Transport:** stdio via satu baris `npx`, jalan lokal tanpa server. Versi HTTP remote opsional di fase lanjutan, self-hosted di GEEKOM mini PC lewat Cloudflare Tunnel.

```json
{
  "mcpServers": {
    "requiem-ui": { "command": "npx", "args": ["-y", "requiem-ui-mcp@<versi-pinned>"] }
  }
}
```

(Nama paket final tergantung keputusan nama, §15. Dokumentasi menganjurkan pin versi.)

| Tool | Input | Output |
|---|---|---|
| `list_components` | `category?` | daftar komponen: nama, deskripsi, prioritas, class utama |
| `get_component` | `name`, `theme?` | varian, modifier, snippet HTML per tema, catatan aksesibilitas |
| `list_themes` | — | daftar tema + deskripsi segmen |
| `get_theme_tokens` | `theme` | semua token (warna, radius, font, tekstur) sebagai JSON + CSS |
| `create_theme` | `name`, `base` (tema dasar), `overrides` (token) | CSS tema turunan + laporan kontras |
| `scaffold_page` | `template` (`band-landing`, `tour-page`, `merch-store`), `theme`, `content?` | kerangka HTML lengkap dengan komponen yang valid |
| `check_contrast` | `foreground`, `background`, `size?` | rasio, lulus/gagal WCAG AA, saran perbaikan |

Prinsip MCP:

- Semua output deterministik dan divalidasi dengan schema; input tidak valid ditolak dengan pesan jelas.
- Server **read-only** untuk file sistem: tidak menulis file, tidak menjalankan shell. Tool hanya mengembalikan teks.
- Versi MCP ditampilkan di output `list_themes` supaya AI tahu versi DS yang dipakai.
- Versi remote (jika dibuat) memerlukan autentikasi, rate limit, dan pembatasan ukuran request.

---

## 8. Security & Dependencies

Requirement dari Dave: setiap dependency harus bebas CVE yang diketahui, termasuk isu keamanan Node.js terbaru. **Pengecekan di bawah adalah point-in-time (10 Des 2026)**, bukan jaminan permanen. Karena itu pengecekan diulang di CI dan sebelum setiap rilis.

### 8.1 Node.js

- Rilis keamanan Oktober 2026 (https://nodejs.org/en/blog/vulnerability/october-2026-security-releases) menetapkan floor 22.23.4, 24.22.1, 26.12.1.
- Saat dicek tanggal 10 Des 2026, ada rilis keamanan yang lebih baru: **9 Des 2026** (https://nodejs.org/en/blog/vulnerability/december-2026-security-releases), yang memperbaiki beberapa isu severity high (antara lain CVE-2026-143941, CVE-2026-143942, CVE-2026-143943) di 22.x, 24.x, 26.x. Versi di `nodejs.org/dist/index.json` per tanggal itu: **22.24.0, 24.24.0, 26.15.0**. Ada juga rilis keamanan 11 Nov 2026 di daftar advisori Node.js yang isinya tidak dibaca untuk dokumen ini.
- Jadi floor Oktober dianggap sudah usang. Floor yang dipakai di PRD: **22.24.0 / 24.24.0 / 26.15.0** (atau lebih baru saat rilis), dan angka ini dicek ulang tiap rilis.
- `engines` di setiap `package.json`: `"node": "^22.24.0 || ^24.24.0 || >=26.15.0"`. (Bentuk `>=22.24.0` saja tidak cukup, karena 24.0.0 memenuhinya padahal belum dipatch.) Karena `engines` hanya peringatan secara default, tambahkan `engine-strict=true` di `.npmrc` dan pengecekan versi di CI.
- CI jalan di LTS yang sudah dipatch: matriks 22 / 24 / 26 dengan `actions/setup-node` memakai `check-latest: true`, dan satu langkah yang gagal kalau `process.version` di bawah floor. Versi utama untuk development: Node 24 LTS.

### 8.2 Kebijakan dependency minimal

- **`packages/core`:** nol runtime dependency. Hanya `tailwindcss` sebagai peer dependency (range `^4`). Build tooling = devDependencies, tidak ikut ke paket publish.
- **`packages/mcp`:** dependency langsung hanya `@modelcontextprotocol/sdk` dan `zod`. Catatan jujur: SDK itu sendiri membawa dependency transitif (misalnya express, hono, jose, ajv). Saat dicoba install di folder kosong, `npm ls --all` menampilkan lebih dari 100 entri. Jadi "hanya dua dependency" berlaku untuk dependency langsung; seluruh pohon tetap masuk audit.
- `apps/docs` dan `examples/*` private (tidak dipublish); dependency-nya tetap diaudit.
- Setiap dependency baru butuh alasan tertulis di PR.

### 8.3 Pinning & lockfile

- Versi dependency di-pin **exact** (tanpa `^`/`~`) di `package.json`, `save-exact=true` di `.npmrc`.
- `package-lock.json` (atau pnpm lockfile) di-commit; CI memakai `npm ci`.
- `ignore-scripts=true` saat install di CI, kecuali yang memang dibutuhkan.
- Peer dependency Tailwind memakai range, karena itu kontrak kompatibilitas untuk pengguna; versi yang diuji di-pin di devDependencies.

### 8.4 Gate di CI & pemantauan

- `npm audit --audit-level=low` dan **OSV-Scanner** sebagai gate yang **memblokir merge**.
- **Dependabot** (atau Renovate) untuk update dependency dan GitHub Actions; update keamanan diprioritaskan.
- **GitHub Security Advisories** + private vulnerability reporting aktif; `SECURITY.md` menjelaskan cara melapor.
- Aksi GitHub Actions di-pin ke commit SHA.

### 8.5 Rilis

- **SBOM** (CycloneDX atau SPDX) dihasilkan dan dilampirkan di setiap rilis.
- **npm provenance** (`npm publish --provenance` dari GitHub Actions).
- **2FA wajib** di akun/organisasi npm (idealnya trusted publishing/OIDC, tanpa token jangka panjang).
- **Pre-release dependency check:** sebelum tiap rilis, jalankan audit penuh terhadap advisori terbaru saat itu (npm audit, OSV, cek halaman keamanan Node.js), cek floor Node, lalu catat hasil dan tanggalnya di catatan rilis.

### 8.6 Hasil pengecekan versi & advisori (10 Des 2026, point-in-time)

Sumber: OSV API, GitHub Advisory Database API, registry npm.

| Paket | Versi terbaru (dicek) | Advisori yang ditemukan | Floor aman |
|---|---|---|---|
| `tailwindcss` (v4) | 4.3.5 | Tidak ada advisori di OSV maupun GitHub Advisory Database | pakai 4.3.5 (pin) |
| `@modelcontextprotocol/sdk` | 1.32.2 | 9 advisori historis (high/medium; antara lain CVE-2026-111767, -111768, -111769, -111771, CVE-2026-104850), semua diperbaiki di ≤ 1.32.0 | **≥ 1.32.0**, pin 1.32.2; jangan pakai versi lebih lama |
| `zod` | 4.6.7 | 2 advisori: GHSA-mrhx-c7xc-m3w5 (alias CVE-2023-54404; memory exhaustion pada validasi koleksi besar, diperbaiki di 4.6.6) dan GHSA-m95q-7qp3-xv42 (CVE-2023-4316; DoS, hanya zod ≤ 3.22.2) | **≥ 4.6.6**, pin 4.6.7 |

Tambahan: `npm audit` pada instalasi percobaan ketiga paket itu (versi di atas, exact) menghasilkan "0 vulnerabilities" tanggal 10 Des 2026, dan OSV tidak mengembalikan advisori untuk tiga versi tepat tersebut.

Peringatan: ini bukan klaim bahwa paket-paket itu "bebas CVE selamanya". Advisori baru bisa muncul kapan saja. Karena itu gate CI di §8.4 dan pengecekan pra-rilis di §8.5 adalah mekanisme utamanya, bukan tabel ini.

---

## 9. Repo structure & tech stack

```
requiem-ui/
├─ packages/
│  ├─ core/           # plugin Tailwind v4 (CSS + plugin entry), tema, komponen
│  └─ mcp/            # MCP server (stdio), data dari core
├─ apps/
│  └─ docs/           # situs dokumentasi + live theme switcher
├─ examples/
│  └─ band/           # contoh situs band lengkap
├─ docs/
│  └─ PRD.md
├─ .github/workflows/ # CI, audit, release
├─ LICENSE            # MIT
├─ SECURITY.md
└─ README.md
```

Tech stack (usulan, versi final di-pin saat implementasi):

- Monorepo: npm workspaces atau pnpm workspaces (belum diputuskan).
- Bahasa: CSS (Tailwind v4 `@plugin` / CSS-first) + TypeScript untuk plugin dan MCP.
- Docs: static site generator ringan (mis. Astro) agar docs tanpa JS berat.
- Test: contoh HTML + visual snapshot, uji kontras otomatis, uji MCP tool dengan schema.
- Lint/format: tool standar, ikut diaudit.
- Lisensi: MIT. Font: Google Fonts (OFL), tidak di-bundle di core.

---

## 10. Release & versioning

- **SemVer.** `0.x` selama API class masih berubah; `1.0.0` setelah API class dan token stabil.
- core dan mcp dirilis **bareng dengan nomor versi yang sama** (fixed versioning), supaya MCP selalu cocok dengan DS.
- Perubahan nama class/token = breaking change (minor di 0.x, major setelah 1.0), dicatat di CHANGELOG.
- Rilis lewat GitHub Actions dengan provenance, SBOM, dan 2FA/OIDC (§8.5).
- Pre-release `next` tag untuk uji sebelum rilis stabil.

---

## 11. Roadmap

| Fase | Isi | Hasil |
|---|---|---|
| 1 | Token + 4 tema | Variable lengkap, tema bisa di-preview, kontras lulus |
| 2 | Komponen inti (P0, lalu P1) | Plugin berfungsi, komponen signature jadi |
| 3 | Docs + contoh situs band | Live theme switcher, halaman band utuh |
| 4 | MCP server | 7 tool berjalan lewat `npx`, data sinkron dengan core |
| 5 | Rilis npm | Provenance, SBOM, audit pra-rilis, v0.1 |
| Lanjutan | MCP remote (HTTP), tema/komponen P2 | Self-host di mini PC lewat Cloudflare Tunnel |

Sengaja tidak ada tanggal. Jadwal diisi setelah Dave bilang "go" dan scope fase 1 diperjelas.

---

## 12. Success metrics (target, bukan data)

Semua angka di bawah adalah **target**, belum ada data.

Kualitatif:

- Empat tema terasa berbeda dan punya karakter kuat dalam sekali lihat.
- Contoh situs band bisa dibuat orang lain tanpa baca source code, hanya dari docs.
- AI tool bisa membuat halaman valid hanya dengan MCP, tanpa ngarang class.

Target terukur (diisi setelah rilis, dievaluasi realistis):

- 100% pasangan teks/latar di semua tema lulus 4.5:1 (dicek otomatis di CI).
- 0 advisori terbuka pada dependency saat rilis (dari audit pra-rilis).
- Waktu dari nol sampai halaman band jalan lewat docs: target di bawah 15 menit.
- Ada pengguna eksternal pertama (isu, PR, atau situs yang memakai) — target kualitatif setelah rilis.

---

## 13. Risks & mitigasi

| Risiko | Mitigasi |
|---|---|
| Lisensi font | Hanya font Google Fonts; cek lisensi tiap font sebelum rilis; tidak bundle font di core |
| Blackletter sulit dibaca | Hanya untuk judul besar; ada alternatif `Pirata One`; body pakai font terbaca |
| Kontras gelap bermasalah | Token berpasangan (teks-di-atas-latar), `check_contrast` di CI dan di MCP |
| Efek grain/flicker mengganggu | Opsional, mati di `prefers-reduced-motion`, tidak menutupi teks |
| Kemiripan dengan DaisyUI | Implementasi ditulis sendiri; tidak menyalin kode; arsitektur token dan nama class dirancang sendiri |
| Dependency rentan | Kebijakan §8: minimal dependency, audit di CI, pengecekan pra-rilis |
| Isu keamanan Node.js baru | Floor `engines` diperbarui tiap rilis; CI pada versi terpatch |
| Scope membengkak | P0/P1 dulu, P2 setelah v0.1 |
| MCP remote disalahgunakan | Remote opsional, perlu auth dan rate limit; lokal stdio jadi default |
| Nama bentrok | Cek ketersediaan nama npm/GitHub sebelum rilis (§15) |

---

## 14. Rencana cek lisensi

- Sebelum rilis: cek lisensi tiap font pada halaman Google Fonts masing-masing (umumnya SIL OFL).
- Cek lisensi semua dependency (`license-checker` atau setara) dan pastikan kompatibel dengan MIT.

---

## 15. Open questions / keputusan

1. **Nama.** Requiem UI (nama kerja), Nocturne UI, atau Gravekit. Hasil cek registry npm tanggal 10 Des 2026: `requiem-ui` dan `nocturne-ui` sudah dipakai paket lain di npm; `gravekit` dan `requiem-ui-mcp` belum ada. Nama scoped seperti `@requiem-ui/core` bisa jadi opsi (butuh membuat organisasi npm; ketersediaannya belum dicek). Keputusan nama harus mempertimbangkan ini.
2. **Akun GitHub.** Repo public dibuat di akun/organisasi mana?
3. **Scope npm.** Pakai scope (`@namaorg/core`, `@namaorg/mcp`) atau nama tanpa scope?
4. **MCP remote.** Perlu versi HTTP self-host di GEEKOM + Cloudflare Tunnel, atau cukup stdio dulu?
5. **Package manager.** npm atau pnpm workspaces?
6. **Floor Node.** Konfirmasi memakai floor Desember (22.24.0 / 24.24.0 / 26.15.0) menggantikan floor Oktober.
7. **Lokasi contoh.** `examples/band` sebagai situs demo yang di-host di mana?

---

## 16. Angle konten TikTok

Seri: **"Bikin design system gothic dari nol"** untuk @bonbomdave, audiens Indonesia. Format tanpa harus tampil depan kamera: layar + tangan, voice-over terpisah.

Ide episode:

1. Kenapa gue bikin design system gothic (niche, bukan ikut DaisyUI).
2. Pilih palet: kenapa merah darah di atas hitam malah gagal kontras.
3. Font blackletter: cantik tapi tidak terbaca, solusinya?
4. Bikin ornamen jendela katedral pakai CSS.
5. Tema band: efek kertas sobek dan fotokopi.
6. Noir: film grain dan bayangan tirai venetian.
7. Bikin MCP server supaya AI tidak ngarang class.
8. Demo: minta Cursor bikin situs band pakai MCP-nya.
9. Rilis ke npm: provenance, SBOM, 2FA (konten edukasi keamanan).

Konten ini sekaligus jadi dokumentasi proses dan bahan promosi repo.
