# Aero Nusantara

[![make.fun](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/wendywooyyy-creator/aero-nusantara-flight-game/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/wendywooyyy-creator/aero-nusantara-flight-game/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

Arcade flight game senja di atas kota Nusantara: lepas landas dari runway,
terbang melewati **8 ring emas** — di atas kota berlampu, jembatan kabel di
atas sungai, air terjun dan danau di kaki gunung salju — lalu mendarat
kembali dengan mulus.

Satu file WebGL2 (`game/index.html`), tanpa network, tanpa CDN, tanpa aset
eksternal. Semua geometri, tekstur decal, dan audio dibuat prosedural di
dalam file.

## Cara main

Buka `game/index.html` di browser desktop, klik **TERBANG**.

| Kontrol | Fungsi |
|---|---|
| W / S | throttle naik / turun |
| Panah atas / bawah | pitch (naik / turun) |
| Panah kiri / kanan | roll (bank) |
| A / D | rudder |
| Shift | boost |
| F | flap |
| G | landing gear |
| 1–6 atau C | kamera: chase, cockpit, wing, side, top, cinematic |
| Drag mouse / roda | lihat sekeliling / zoom kamera |
| P / R / M | jeda / ulang / suara |

## Isi game

- Langit senja gradasi oranye–magenta–ungu, matahari rendah dengan glow,
  bintang awal, bloom sungguhan (bright pass + blur + composite),
  tone mapping, dan vignette.
- Kota prosedural: gedung bervariasi dengan jendela menyala hangat/dingin,
  atap bertingkat, AC, antena berbeacon, jalan bermarka, lampu jalan,
  mobil berlampu yang bergerak, taman dan pohon low-poly.
- Sungai dengan Fresnel, riak bergerak, dan glitter matahari; jembatan
  kabel berlampu; gunung salju berdasarkan ketinggian dengan aerial
  perspective dan height fog di lembah.
- Panorama alam: tebing, tujuh air terjun beranimasi dengan kabut, danau,
  hutan lebat.
- Pesawat PK-RAI livery merah-putih garis navy, logo burung dan registrasi
  di sirip/badan, kanopi gelap, baling-baling blur disc, lampu navigasi,
  strobe, wingtip trail, dan blob shadow.
- HUD lengkap: panel misi + progress ring, kompas pita, kecepatan,
  ketinggian, vertical speed, throttle, indikator Flap/Gear/Boost, minimap
  bulat dengan rute ring, dan jarak ring berikutnya.
- Rasa terbang: inersia pitch/roll/yaw, kamera chase dengan damping,
  FOV kick saat boost, stall, flap/gear memengaruhi kecepatan, pendaratan
  dinilai, audio mesin prosedural WebAudio.

## Struktur

- `game/index.html` — game lengkap (shader, dunia, pesawat, HUD, audio).
- `main.ts` — packaging deterministik: salin `game/` + `screenshots/` ke
  output dan tulis dossier make.fun.
- `vendor/makefun-game.ts` — kit make.fun, tidak diubah.
- `screenshots/` — 4 tangkapan asli dari game yang berjalan.

## Lisensi

MIT — lihat `LICENSE`.
