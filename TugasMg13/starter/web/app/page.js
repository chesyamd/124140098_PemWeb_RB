import Link from "next/link";

export default function Beranda() {
  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 20px" }}>
      <h1>Ringkas Pengumuman</h1>
      <p>Fitur AI untuk meringkas pengumuman kampus.</p>
      <Link href="/ringkas">Buka halaman Ringkas →</Link>
    </main>
  );
}