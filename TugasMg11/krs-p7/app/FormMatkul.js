"use client";
import { useState } from "react";

export default function FormMatkul({ onSukses }) {
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [sks, setSks] = useState("");

  const [galatKode, setGalatKode] = useState("");
  const [galatNama, setGalatNama] = useState("");
  const [galatSks, setGalatSks] = useState("");
  const [pesan, setPesan] = useState("");

  async function tambah(e) {
    e.preventDefault();
    setGalatKode("");
    setGalatNama("");
    setGalatSks("");
    setPesan("");

    const res = await fetch("http://localhost:8000/matkul", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kode, nama, sks: Number(sks) }),
    });

    // 422 — data salah, baca `detail` dan sebar ke kolomnya
    if (res.status === 422) {
      const { detail } = await res.json();
      for (const d of detail) {
        const kolom = d.loc[d.loc.length - 1];
        if (kolom === "kode") setGalatKode(d.msg);
        if (kolom === "nama") setGalatNama(d.msg);
        if (kolom === "sks") setGalatSks(d.msg);
      }
      return;
    }

    // 409 — kode sudah ada
    if (res.status === 409) {
      const { detail } = await res.json();
      setGalatKode(detail);
      return;
    }

    if (!res.ok) {
      setPesan("Gagal menyimpan. Coba lagi.");
      return;
    }

    setPesan("Mata kuliah tersimpan.");
    setKode("");
    setNama("");
    setSks("");
    onSukses();     // beri tahu halaman induk untuk memuat ulang daftar
  }

  return (
    <form onSubmit={tambah}>
      <div>
        <label htmlFor="kode">Kode</label>
        <input
          id="kode"
          value={kode}
          onChange={(e) => setKode(e.target.value)}
          placeholder="IF25-22020"
        />
        {galatKode && <div role="alert">{galatKode}</div>}
      </div>

      <div>
        <label htmlFor="nama">Nama</label>
        <input
          id="nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Sistem Operasi"
        />
        {galatNama && <div role="alert">{galatNama}</div>}
      </div>

      <div>
        <label htmlFor="sks">SKS</label>
        <input
          id="sks"
          value={sks}
          onChange={(e) => setSks(e.target.value)}
          placeholder="3"
        />
        {galatSks && <div role="alert">{galatSks}</div>}
      </div>

      <button type="submit">Tambah</button>
      {pesan && <p>{pesan}</p>}
    </form>
  );
}