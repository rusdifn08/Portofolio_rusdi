# Product Context — Rusdi Portfolio (Supernova Labs Studio)

## Platform
web

## Purpose & Audience
Portofolio resmi **Rusdi** — Full-Stack & Systems Engineer serta pendiri **Supernova Labs Studio** (`https://supernovalabs.studio`).
Ditujukan untuk pengambil keputusan IT perusahaan (enterprise/manufaktur), klien ekspor B2B, pendiri startup, serta rekruter teknis yang mengevaluasi proyek nyata lintas platform.

## Showcase Inventory (12 Projects)
1. **Gistex Monitoring System** (`RFID_Tracking_v2`) — Client Enterprise: PT. Gistex Garment Indonesia (RFID + MQTT + WebSocket multi-plant tracking).
2. **PT. Matrispan Exim Phoenix Corp** (`matrispanmepc`) — Client Jasa: Portal dagang ekspor B2B & generator proforma invoice PDF.
3. **NovaDesk (NovaWalldesk v3.0)** (`NovaDesk`) — Desktop productivity OS berbasis Rust, Tauri v2, PixiJS v8, SQLite WAL + FTS5.
4. **3D Office Agent AI Hub** (`3D Office Agent AI`) — Monitoring multi-agen AI spasial Three.js, A* pathfinding, Socket.IO.
5. **NexusStat — Developer Tools** (`Developer Tools`) — Workspace orchestrator, kernel PID monitor, 4-hour SQLite WAL Performance DVR.
6. **Caffee Labs — Master Your Brew** (`Coffe Labs`) — Ekosistem kopi Flutter + Rust Axum, AI Extraction Lab & Kasir POS offline.
7. **Supernova POS — OmniPOS & ERP** (`Supernova POS`) — POS & ERP 100% offline-first (Flutter + Rust FFI + Clean Architecture DDD).
8. **GROWTH — Productivity Suite** (`GROWTH`) — Mobile Claymorphism suite 15 modul + Rust Axum backend.
9. **VOWROLL — Wedding Camera** (`Wedding Disposible Camera`) — Kamera film digital WebGL2 + Hono Cloudflare Workers + Delayed Reveal Vault.
10. **Mugen-Cho Minamo — Wedding 3D** (`Wedding 3D Kimetsu No Yaiba`) — Undangan 3D React Three Fiber + GLSL shaders + RSVP Supabase.
11. **Supernova Labs Studio Portal** (`Landing Pages Supernova`) — Company profile agensi B2B bergaya Swiss Corporate Brutalism (Astro + React).
12. **Nusantara Play — Game 3D** (`Game Indonesia`) — Hub sosial 3D & minigame multiplayer Godot Engine 4 + server Rust Axum 20 Hz.

## Primary Actions
- Menjelajahi 12 studi kasus proyek di tab **Projects (12)**, sorotan enterprise di **Client & Systems**, dan daftar keahlian di **Tech Stack**.
- Membuka detail arsitektur teknis tiap proyek pada rute `/project/:slug`.
- Menghubungi Rusdi melalui WhatsApp (`0851 7428 9548`), Email (`rusdifn08@gmail.com`), GitHub (`@rusdifn08`), atau meninggalkan catatan di Guestbook (`Comments`).

## Layout Constraint
Mempertahankan struktur bagian dan alur halaman dari repositori dasar `EkiZR/Portofolio_V5`:
`WelcomeScreen` -> `Navbar` -> `Home` (hero 2-kolom dengan typing effect & `Animation1.gif`) -> `About` (monogram melingkar & 3 stat card) -> `Portofolio` (3-tab showcase) -> `ProjectDetail` (`/project/:slug` split layout) -> `Contact` (2-kolom formulir + `SocialLinks` + `Comments`) -> `Footer`.
