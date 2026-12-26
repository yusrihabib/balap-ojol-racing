# Balap Ojol Racing

Game balap motor ojol 3D berbasis browser yang telah dipecah dari satu file HTML menjadi struktur proyek terpisah (HTML, CSS, JavaScript, font WOFF2, tekstur WebP, dan model 3D GLB biner).

## Struktur Proyek

```
.
├── index.html
├── css/
│   ├── fonts.css
│   └── style.css
├── js/
│   └── game.js
└── assets/
    ├── fonts/       # Kanit WOFF2 (400, 600, 900, 700-italic, 900-italic)
    ├── textures/    # Tekstur lingkungan & jaket (.webp)
    └── models/      # Paket model 3D (.glb)
```

## Cara Menjalankan

Karena aset `.glb` dan `.webp` dimuat menggunakan `fetch`, jalankan proyek melalui web server lokal (bukan langsung lewat `file://`):

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.
