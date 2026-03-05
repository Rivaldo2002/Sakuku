# 💳 Sakuku - Digital Wallet Dashboard

Sakuku adalah aplikasi *Single Page Application* (SPA) dasbor dompet digital yang dibangun dengan arsitektur Full-Stack. Aplikasi ini mendukung fitur otentikasi yang aman, pembaruan saldo, dan transfer uang menggunakan prinsip *Database Transactions* (ACID).

---

## 🛠️ Tech Stack

**Frontend:**
* React.js (Vite)
* Tailwind CSS
* Axios (Integrasi API)
* React Router DOM (Client-side routing)

**Backend:**
* Laravel (PHP Framework)
* MySQL (Relational Database)
* JSON Web Token (JWT) Authentication
* RESTful API Architecture

---
## 📊 Entity Relationship Diagram (ERD)

Berikut adalah struktur database relasional untuk aplikasi Sakuku:

```mermaid
erDiagram
    USERS ||--|| WALLETS : "has one"
    WALLETS ||--o{ TRANSACTIONS : "has many"

    USERS {
        bigint id PK
        string username UK "Unique"
        string email UK "Unique"
        string password
        timestamp created_at
        timestamp updated_at
    }

    WALLETS {
        bigint id PK
        bigint user_id FK
        decimal balance "Default: 0"
        timestamp created_at
        timestamp updated_at
    }

    TRANSACTIONS {
        bigint id PK
        bigint wallet_id FK
        enum type "deposit, withdrawal, transfer"
        decimal amount
        string reference_id UK "Unique"
        text description "Nullable"
        timestamp created_at
        timestamp updated_at
    }

```
---

## 🚀 Langkah-Langkah Menjalankan Project (How to Run)

Project ini menggunakan arsitektur *Monorepo* (pemisahan folder Backend dan Frontend). Anda perlu menjalankan dua terminal secara bersamaan.

### Prasyarat (Prerequisites)
Pastikan sistem Anda sudah terinstal:
* PHP & Composer
* Node.js & npm
* MySQL (XAMPP / Laragon / dll)

### 1. Setup Backend (Laravel)
Buka terminal dan arahkan ke folder `backend`:
```bash
cd backend
composer install
cp .env.example .env

```

Buka file `.env` dan sesuaikan konfigurasi database Anda (misal: `DB_DATABASE=sakuku_db`). Kemudian jalankan perintah berikut:

```bash
php artisan key:generate
php artisan jwt:secret
php artisan migrate
php artisan serve

```

*Backend akan berjalan di: `http://127.0.0.1:8000*`

### 2. Setup Frontend (React)

Buka **terminal baru** (biarkan terminal backend tetap berjalan), lalu arahkan ke folder `frontend`:

```bash
cd frontend
npm install

```

Buka file `.env` di dalam folder frontend (jika ada), dan pastikan URL API mengarah ke backend lokal Anda. Lalu jalankan:

```bash
npm run dev

```

*Frontend akan berjalan di: `http://localhost:5173*`
