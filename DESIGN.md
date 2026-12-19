# Design System — Carbon Obsidian & Signal Amber

## Direction
Memadukan struktur tata letak `Portofolio_V5` dengan disiplin visual Impeccable: permukaan gelap berkarakter teknikal tinggi, tipografi solid tanpa gradien dekoratif pada teks, tanpa *blob* neon ungu/indigo, dan hierarki kontras terukur (WCAG AA ≥ 4.5:1).

## Color Palette
- **Ground (`--bg-canvas`):** `#090A0F` (Carbon Obsidian)
- **Elevated Surface (`--bg-surface`):** `#11131B`
- **Subtle / Hover Surface (`--bg-subtle`):** `#181B26`
- **Primary Ink (`--ink-primary`):** `#F4F4F6`
- **Secondary Ink (`--ink-secondary`):** `#B4B9C7` (kontras > 9:1 di atas `#090A0F` dan `#11131B`)
- **Muted / Placeholder Ink (`--ink-muted`):** `#8E95A8`
- **Primary Accent (`--accent-amber`):** `#F59E0B` (Signal Amber — teks pada tombol solid menggunakan `#090A0F` dengan kontras ~10:1)
- **Secondary Accent (`--accent-emerald`):** `#10B981` (Status / Client badge)
- **Borders:** `rgba(255, 255, 255, 0.10)` default, `rgba(245, 158, 11, 0.45)` saat interaksi

## Typography
- **Display Headings:** `Bricolage Grotesque` (600, 700) — tracking rapat `-0.025em`
- **UI & Body:** `Onest` (400, 500, 600, 700) — ukuran body minimal `14px`, caption minimal `12px`
- **Technical Metadata / Counters:** `JetBrains Mono` (400, 500)

## Surface & Component Rules
- Nol teks gradien (`bg-clip-text text-transparent` dilarang).
- Nol palet ungu/violet/indigo atau cyan neon di atas gelap.
- Nol kartu bersarang (*nested cards*); pemisahan sub-bagian di dalam satu panel menggunakan pembatas garis `border-t border-white/10`.
- Nol *shadow* difus lebar dipasangkan dengan *hairline border* pada deretan kartu; kartu memakai batas `1px` tegas (`border border-white/10`).
- Nol *kicker* di atas heading dan nol *hover layout shift* (ukuran elemen tetap saat hover/fokus).
