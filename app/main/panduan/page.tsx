import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { MainSidebar } from "../main-sidebar";
import { getCurrentUserContext } from "@/lib/server-permissions";
import { MainContentLoading } from "../main-content-loading";
import { NotificationDropdown } from "../dashboard/notification-dropdown";
import { TodayLabel } from "../dashboard/today-label";
import { ProfileMenu } from "../profile-menu";
import "../../../styles/dashboard.css";
import "../../../styles/user-guide.css";

export const metadata: Metadata = {
  title: "Panduan Pengguna | XL Perfumes",
  description: "Panduan singkat menggunakan fitur operasional XL Perfumes.",
};

const guideSections = [
  { id: "mulai", label: "Mulai menggunakan" },
  { id: "lapangan", label: "Tugas lapangan" },
  { id: "inventaris", label: "Inventaris" },
  { id: "jaringan", label: "Jaringan toko" },
  { id: "administrasi", label: "Administrasi" },
];

export default function UserGuidePage() {
  return (
    <main className="dashboard-shell">
      <MainSidebar />
      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="breadcrumb">BANTUAN <span>/</span> PANDUAN PENGGUNA</div>
          <div className="topbar-right"><TodayLabel /><NotificationDropdown /><ProfileMenu /></div>
        </header>
        <Suspense fallback={<MainContentLoading />}>
          <AuthorizedUserGuide />
        </Suspense>
      </div>
    </main>
  );
}

async function AuthorizedUserGuide() {
  const { role } = await getCurrentUserContext();

  return (
    <div className="dashboard-content user-guide-content">
          <section className="user-guide-hero" aria-labelledby="user-guide-title">
            <span className="user-guide-eyebrow">PUSAT BANTUAN</span>
            <h1 id="user-guide-title">Panduan Pengguna</h1>
            <p>Petunjuk singkat untuk menjalankan pekerjaan sehari-hari di XL Perfumes. Fitur yang terlihat mengikuti akses akun Anda.</p>
            <div className="user-guide-role">Peran akun <strong>{role === "spg" ? "SPG" : role === "gudang" ? "Gudang" : role === "collecting" ? "Collecting" : role === "owner" ? "Owner" : "Admin"}</strong></div>
          </section>

          <nav className="user-guide-index" aria-label="Daftar isi panduan">
            {guideSections.map(({ id, label }, index) => (
              <a href={`#${id}`} key={id}><span>{String(index + 1).padStart(2, "0")}</span>{label}</a>
            ))}
          </nav>

          <section className="user-guide-section" id="mulai" aria-labelledby="guide-start-title">
            <div className="user-guide-section-heading"><span>01</span><div><h2 id="guide-start-title">Mulai menggunakan</h2><p>Kenali menu dan hal dasar sebelum memproses data.</p></div></div>
            <div className="user-guide-cards">
              <article className="user-guide-card"><h3>Buka fitur dari menu</h3><p>Gunakan navigasi di sisi kiri pada komputer. Di ponsel, gunakan tab bawah atau tombol <strong>Menu</strong> untuk membuka fitur lainnya. Menu yang tersedia bergantung pada peran dan izin akun.</p></article>
              <article className="user-guide-card"><h3>Periksa ringkasan</h3><p>Mulai dari <Link href="/main/dashboard">Ringkasan</Link> untuk melihat metrik dan tugas cepat yang disediakan bagi peran Anda. Jika data gagal dimuat, gunakan tombol <strong>Coba lagi</strong> bila tersedia.</p></article>
              <article className="user-guide-card"><h3>Kelola akun</h3><p>Buka menu profil di kanan atas untuk melihat pilihan akun. Keluar dari akun setelah selesai menggunakan perangkat bersama.</p></article>
            </div>
          </section>

          <section className="user-guide-section" id="lapangan" aria-labelledby="guide-field-title">
            <div className="user-guide-section-heading"><span>02</span><div><h2 id="guide-field-title">Tugas lapangan</h2><p>Alur kerja untuk SPG dan Collecting.</p></div></div>
            <div className="user-guide-steps">
              <article><span>01</span><div><h3>Susun rute toko</h3><p>Buka <Link href="/main/rute-toko">Rute Toko</Link>, pilih zona tugas, lalu seret toko untuk mengubah urutan. Tombol panah juga dapat memindahkan toko. Izinkan lokasi bila ingin menyusun rute dari posisi Anda; tautan navigasi membuka peta untuk toko yang dipilih.</p></div></article>
              <article><span>02</span><div><h3>Mulai kunjungan</h3><p>Buka <Link href="/main/kunjungan-toko">Kunjungan Toko</Link>, cari nama toko atau pindai QR toko. Jika datang dari Rute Toko, pastikan QR yang dipindai sesuai toko tujuan, lalu ikuti petunjuk check-in di layar.</p></div></article>
              <article><span>03</span><div><h3>Catat stok atau barang</h3><p>Pada detail kunjungan, gunakan <strong>Update Stok Toko</strong> untuk menyesuaikan jumlah varian. Gunakan <strong>Masukkan Barang ke Toko</strong> untuk memindai produk berstatus Di Collecting. Tinjau daftar sebelum menyimpan perubahan.</p></div></article>
              <article><span>04</span><div><h3>Ambil barang sesuai peran</h3><p>Gunakan <Link href="/main/ambil-barang">Ambil Barang</Link> untuk memindai barcode produk yang tersedia di gudang dan menambahkannya ke daftar proses. Pastikan kode yang dipindai benar sebelum mengirim daftar.</p></div></article>
            </div>
          </section>

          <section className="user-guide-section" id="inventaris" aria-labelledby="guide-inventory-title">
            <div className="user-guide-section-heading"><span>03</span><div><h2 id="guide-inventory-title">Inventaris</h2><p>Kelola varian, stok, barcode, dan pergerakan produk.</p></div></div>
            <div className="user-guide-cards">
              <article className="user-guide-card"><h3>Stok Gudang</h3><p>Periksa persediaan per cabang. Gunakan <strong>Tambah</strong> untuk mencatat barang masuk, lalu pindai atau masukkan barcode sesuai petunjuk. Rincian stok dapat dibuka dari baris produk.</p><Link href="/main/warehouse-stock">Buka Stok Gudang →</Link></article>
              <article className="user-guide-card"><h3>Stok Toko</h3><p>Cari toko untuk melihat stoknya. Gunakan aksi tambah atau penyesuaian pada toko yang sesuai, pilih varian, masukkan jumlah dan simpan perubahan.</p><Link href="/main/store-stock">Buka Stok Toko →</Link></article>
              <article className="user-guide-card"><h3>Varian dan produk</h3><p>Daftarkan varian beserta cabang, jumlah, satuan, dan harga satuan sebelum membuat produk. Pada <strong>Generate Produk</strong>, pilih cabang, varian, dan jumlah, kemudian cek hasil kode barcode.</p><Link href="/main/variants">Daftar Varian →</Link></article>
              <article className="user-guide-card"><h3>Cari dan cetak barcode</h3><p>Gunakan filter di Daftar Produk untuk mencari nama varian atau kode QR. Buka detail untuk melihat informasi dan riwayat. Menu cetak barcode menyediakan lembar barcode produk atau toko sesuai akses Anda.</p><Link href="/main/products">Daftar Produk →</Link></article>
            </div>
          </section>

          <section className="user-guide-section" id="jaringan" aria-labelledby="guide-network-title">
            <div className="user-guide-section-heading"><span>04</span><div><h2 id="guide-network-title">Jaringan toko</h2><p>Data cabang, zona, dan toko saling mendukung tugas operasional.</p></div></div>
            <div className="user-guide-network-list">
              <p><strong>Daftar Cabang</strong><span>Kelola cabang yang menjadi acuan penugasan dan inventaris.</span></p>
              <p><strong>Daftar Zona</strong><span>Atur kelompok toko, anggota, dan rute kerja sesuai akses.</span></p>
              <p><strong>Daftar Toko</strong><span>Temukan atau perbarui data toko yang digunakan saat kunjungan.</span></p>
              <p><strong>Kunjungan Toko</strong><span>Pilih toko untuk memulai kunjungan dan mencatat aktivitas.</span></p>
            </div>
          </section>

          <section className="user-guide-section" id="administrasi" aria-labelledby="guide-admin-title">
            <div className="user-guide-section-heading"><span>05</span><div><h2 id="guide-admin-title">Administrasi</h2><p>Fitur ini tersedia bagi akun yang diberi izin administrasi.</p></div></div>
            <div className="user-guide-cards">
              <article className="user-guide-card"><h3>Pengguna</h3><p>Tambah atau ubah akun dengan nama, username, peran, dan cabang. Periksa kembali informasi dan status akun sebelum menyimpan.</p></article>
              <article className="user-guide-card"><h3>Akses Peran</h3><p>Pilih fitur yang dapat dibuka oleh tiap peran, lalu simpan perubahan. Hak akses menentukan menu yang tampil dan halaman yang dapat digunakan.</p></article>
              <article className="user-guide-card"><h3>Log Aktivitas</h3><p>Gunakan pencarian dan filter yang tersedia untuk meninjau aktivitas yang tercatat.</p></article>
            </div>
          </section>

          <aside className="user-guide-help"><strong>Butuh bantuan?</strong><p>Jika menu atau data yang Anda perlukan tidak terlihat, hubungi administrator untuk memeriksa peran dan izin akun Anda.</p></aside>
    </div>
  );
}
