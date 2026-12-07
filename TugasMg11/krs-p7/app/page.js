"use client";
import { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000";

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [gagal, setGagal] = useState("");

  useEffect(() => {
    fetch(`${API}/matkul`)
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then((d) => {
        console.log("SUKSES: data diterima", d);
        setMatkul(d);
        setGagal("");
      })
      .catch((e) => {
        console.error("GAGAL:", e);
        setGagal(e.message);
      })
      .finally(() => setMemuat(false));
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
    </main>
  );
}