"use client";

import { useRef, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [poin, setPoin] = useState([]);
  const [kategori, setKategori] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState("");
  const [detik, setDetik] = useState(0);
  const batalRef = useRef(null);
  const timerRef = useRef(null);

  const mulaiTimer = () => {
    setDetik(0);
    timerRef.current = setInterval(() => setDetik((d) => d + 1), 1000);
  };

  const hentikanTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const ringkas = async (e) => {
    e.preventDefault();
    setGalat("");
    setPoin([]);
    setMemuat(true);
    mulaiTimer();

    const kendali = new AbortController();
    batalRef.current = kendali;

    try {
      const res = await fetch(`${API}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: kendali.signal,
      });

      if (res.status === 502) {
        throw new Error(
          "Model gagal memberi ringkasan yang valid. Coba lagi atau periksa teks Anda.",
        );
      }
      if (!res.ok) {
        const isi = await res.json().catch(() => ({}));
        const pesan =
          typeof isi.detail === "string"
            ? isi.detail
            : Array.isArray(isi.detail)
              ? isi.detail.map((d) => d.msg).join(", ")
              : `Permintaan gagal (status ${res.status})`;
        throw new Error(pesan);
      }

      const data = await res.json();
      setPoin(data.poin);
      setKategori(data.kategori);
    } catch (err) {
      if (err.name === "AbortError") setGalat("Permintaan dibatalkan.");
      else if (err instanceof TypeError)
        setGalat("Tidak dapat menghubungi server. Pastikan API berjalan.");
      else setGalat(err.message);
    } finally {
      hentikanTimer();
      setMemuat(false);
      batalRef.current = null;
    }
  };

  const batalkan = () => batalRef.current?.abort();

  const ubahPoin = (i, nilai) =>
    setPoin((lama) => lama.map((p, idx) => (idx === i ? nilai : p)));

  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 20px", fontFamily: "system-ui" }}>
      <h1>Ringkas pengumuman</h1>

      <form onSubmit={ringkas}>
        <textarea
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          rows={8}
          placeholder="Tempel pengumuman di sini (minimal 50 karakter)"
          style={{ width: "100%", padding: 12, fontSize: 15 }}
        />
        <p style={{ color: "#666", fontSize: 13 }}>
          {teks.length} karakter{teks.length < 50 && " — minimal 50"}
        </p>

        <button type="submit" disabled={memuat || teks.length < 50}>
          {memuat ? "Meringkas…" : "Ringkas"}
        </button>
        {memuat && (
          <button type="button" onClick={batalkan} style={{ marginLeft: 8 }}>
            Batalkan
          </button>
        )}
      </form>

      {memuat && (
        <p role="status">
          Sedang meringkas… {detik} detik berlalu (perkiraan 5–20 detik)
        </p>
      )}

      {galat && (
        <p role="alert" style={{ color: "#b00020" }}>{galat}</p>
      )}

      {poin.length > 0 && (
        <section style={{ marginTop: 24 }}>
          <p style={{ fontSize: 12, color: "#8a6d00", background: "#fff8e1", padding: "4px 8px", borderRadius: 4, display: "inline-block" }}>
            ✦ Dibuat AI — periksa kembali sebelum dipakai
          </p>
          <p>Kategori: <strong>{kategori}</strong></p>
          <ul>
            {poin.map((p, i) => (
              <li key={i} style={{ marginBottom: 8 }}>
                <textarea
                  value={p}
                  onChange={(e) => ubahPoin(i, e.target.value)}
                  rows={2}
                  style={{ width: "100%", padding: 8 }}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}