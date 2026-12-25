import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <p className="kicker">404 · NYASAR?</p>
        <h1>Salah belok.</h1>
        <p>
          Halaman ini tidak ada, sudah dipindahkan, atau belum sempat dibuat.
          Kembali ke panduan utama dan pilih rute yang benar.
        </p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary">
            Kembali ke beranda
          </Link>
          <Link href="/rute/" className="btn btn-secondary">
            Lihat empat rute
          </Link>
        </div>
      </div>
    </section>
  );
}
