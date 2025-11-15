# Blog Management RESTful API

Ini adalah implementasi RESTful API untuk sistem manajemen blog yang dibangun dengan NestJS, TypeORM, dan MySQL/PostgreSQL.

## Fitur Utama

- **Otentikasi & Otorisasi:** Sistem berbasis JWT dengan peran (Admin, Author, Guest).
- **Manajemen Post:** Operasi CRUD penuh untuk postingan blog.
- **Relasi Database:** Hubungan Many-to-Many antara Post, Kategori, dan Tag.
- **Transaksi Database:** Pembuatan postingan dan asosiasinya (tag/kategori) dilakukan dalam satu transaksi atomik untuk memastikan konsistensi data.
- **Dokumentasi API:** Dokumentasi Swagger (OpenAPI) yang dibuat secara otomatis.
- **Validasi:** Validasi request body otomatis menggunakan `class-validator`.
- **Penanganan Error:** Filter pengecualian global untuk respons error yang konsisten.
- **Integrasi API Eksternal:** Contoh integrasi dengan API publik (`slack`).

## Tech Stack

- **Framework:** NestJS
- **Bahasa:** TypeScript
- **ORM:** TypeORM
- **Database:** MySQL (atau PostgreSQL)
- **Otentikasi:** Passport.js (JWT Strategy)
- **Dokumentasi:** Swagger

## Prasyarat

- Node.js (v18+)
- NPM atau Yarn
- Database yang berjalan (MySQL atau PostgreSQL)
- Git

## Instalasi

1.  **Clone repositori:**

    ```bash
    git clone https://github.com/muhmmdsodiq/be-blog-management.git
    cd be-blog-management
    ```

2.  **Install dependensi:**

    ```bash
    npm install
    ```

3.  **Setup variabel lingkungan:**
    Buat file `.env` dengan menyalin dari `.env.example`.
    ```bash
    cp .env.example .env
    ```
    Kemudian, edit file `.env` dan isi dengan konfigurasi database dan JWT Anda.

## Menjalankan Aplikasi

```bash
# Mode pengembangan (dengan hot-reload)
npm run start:dev

# Mode produksi
npm run build
npm run start:prod
```

Aplikasi akan berjalan di `http://localhost:3000`.

## Dokumentasi API

Setelah aplikasi berjalan, dokumentasi Swagger UI tersedia di:
**http://localhost:3000/docs**

Anda dapat menggunakan antarmuka ini untuk menjelajahi dan menguji semua endpoint API. Pastikan untuk mengotorisasi menggunakan token JWT yang didapat dari endpoint `auth/login`.
