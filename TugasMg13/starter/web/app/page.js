import Link from "next/link";

export default function Beranda() {
  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 20px" }}>
      <h1>Fitur AI Koleksi Tanaman</h1>
      <ul>
        <li><Link href="/ringkas">Ringkas pengumuman (P13)</Link></li>
        <li><Link href="/saran">Saran kategori tanaman (Tugas 4)</Link></li>
      </ul>
    </main>
  );
}