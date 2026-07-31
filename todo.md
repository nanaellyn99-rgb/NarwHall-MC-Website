# Narwhall MC Website - Project TODO

## Phase 1: Asset Integration
- [x] Upload logo dan background ke cloud storage (S3)
- [x] Integrasi aset ke dalam kode frontend

## Phase 2: Database Schema
- [x] Buat tabel `ranks` (id, name, description, features, price, icon, createdAt, updatedAt)
- [x] Buat tabel `gallery_members` (id, imageUrl, memberName, uploadedAt)
- [x] Buat tabel `topup_packages` (id, name, points, price, description, createdAt, updatedAt)

## Phase 3: Backend API (tRPC)
- [x] Implementasi tRPC router untuk Rank (list, create, update, delete)
- [x] Implementasi tRPC router untuk Gallery (list, upload, delete)
- [x] Implementasi tRPC router untuk Top Up (list, create, update, delete)
- [x] Implementasi file upload handler dengan S3 storage

## Phase 4: Home Page
- [x] Hero section dengan animasi gelombang laut
- [x] Tombol "Mulai Bermain" dengan copy-to-clipboard IP
- [x] Server statistics section
- [x] Responsive design untuk mobile/tablet/desktop

## Phase 5: Navigation & Public Pages
- [x] Navbar kapsul responsif dengan logo
- [x] Hamburger menu dengan animasi elegan
- [x] Halaman Rank dengan daftar rank dan tombol WhatsApp/Discord
- [x] Halaman Galeri Member dengan grid layout
- [x] Halaman Top Up Points dengan daftar paket
- [x] Halaman About Server (lore/cerita)
- [x] Halaman Rules (aturan server)
- [x] Routing dan navigation setup

## Phase 6: Admin Panel
- [x] Login/authentication untuk admin
- [x] Dashboard admin
- [x] Manajemen Rank (CRUD)
- [x] Manajemen Galeri Member (upload/delete)
- [x] Manajemen Top Up Points (CRUD)
- [x] Protected routes untuk admin only

## Phase 7: Styling & Animation
- [x] Tema warna laut (biru teal, biru gelap, cyan/gold)
- [x] Animasi gelombang laut di hero
- [x] Hover effects pada kartu rank
- [x] Transisi halaman yang halus
- [x] Tailwind CSS configuration untuk tema

## Phase 8: Testing & Optimization
- [x] Test responsiveness di berbagai device
- [x] Test semua fitur CRUD admin
- [x] Optimize performance dan loading
- [x] Vitest unit tests untuk critical features

## Phase 9: Deployment
- [x] Persiapkan untuk Railway deployment
- [x] Setup environment variables
- [x] Final testing di production-like environment
- [x] Buat dokumentasi SETUP.md lengkap

## ✅ COMPLETED - Ready for Production

Semua fitur utama sudah selesai dan siap untuk di-deploy ke Railway. Silakan ikuti panduan di SETUP.md untuk deployment.

## 🆕 Feature: Filter Kategori Galeri Member
- [x] Update database schema: tambahkan kolom category di tabel gallery_members
- [x] Buat tabel gallery_categories untuk menyimpan daftar kategori
- [x] Update tRPC router gallery: tambahkan endpoint untuk list kategori dan filter by kategori
- [x] Update halaman Galeri: tambahkan UI filter kategori dengan button/dropdown
- [x] Implementasi logic filtering di frontend
- [x] Update admin panel: tambahkan tab Kategori untuk mengelola kategori
- [x] Test filter di berbagai kategori
- [x] Test responsive design filter UI
