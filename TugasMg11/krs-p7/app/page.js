"use client";
import { useEffect, useState } from "react";
import FormMatkul from "./FormMatkul";

const API = "http://localhost:8000";

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [gagal, setGagal] = useState("");

  async function muat() {
    try {
      const r = await fetch(`${API}/matkul`);
      if (!r.ok) throw new Error("HTTP " + r.status);
      const d = await r.json();
      console.log("SUKSES: data diterima", d);
      setMatkul(d);
      setGagal("");
    } catch (e) {
      console.error("GAGAL:", e);
      setGagal(e.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muat();
  }, []);

  if (memuat) return <p>Memuat…</p>;
  if (gagal) return <p role="alert">Gagal memuat: {gagal}</p>;

  return (
    <main>
      <h1>Mata kuliah</h1>
      <ul>
        {matkul.map((m) => (
          <li key={m.kode}>
            {m.kode} — {m.nama} ({m.sks} SKS)
          </li>
        ))}
      </ul>

      <h2>Tambah Mata Kuliah</h2>
      <FormMatkul onSukses={muat} />
    </main>
  );
}