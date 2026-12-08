"use client";

import { useRef, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

const AWAL = {
  judul: "",
  nama_latin: "",
  frekuensi_siram: "",
  kebutuhan_cahaya: "Teduh",
};

export default function Saran() {
  const [form, setForm] = useState(AWAL);
  const [hasil, setHasil] = useState(null);
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState("");
  const [detik, setDetik] = useState(0);
  const [terpakai, setTerpakai] = useState(false);
  const batalRef = useRef(null);
  const timerRef = useRef(null);

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const mulai = () => {
    setDetik(0);
    timerRef.current = setInterval(() => setDetik((d) => d + 1), 1000);
  };

  const stop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const mintaSaran = async (e) => {
    e.preventDefault();
    setGalat("");
    setHasil(null);
    setTerpakai(false);
    setMemuat(true);
    mulai();

    const kendali = new AbortController();
    batalRef.current = kendali;

    try {
      const res = await fetch(`${API}/saran-kategori`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        signal: kendali.signal,
      });

      if (res.status === 502) {
        throw new Error("Model gagal memberi saran yang valid. Coba lagi.");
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

      setHasil(await res.json());
    } catch (err) {
      if (err.name === "AbortError") setGalat("Permintaan dibatalkan.");
      else if (err instanceof TypeError)
        setGalat("Tidak dapat menghubungi server. Pastikan API berjalan.");
      else setGalat(err.message);
    } finally {
      stop();
      setMemuat(false);
      batalRef.current = null;
    }
  };

  const batalkan = () => batalRef.current?.abort();

  const pakaiSaran = () => {
    setForm((lama) => ({ ...lama, kategori_terpilih: hasil.kategori }));
    setTerpakai(true);
  };

  return (
    <main
      style={{
        maxWidth: 720,
        margin: "40px auto",
        padding: "0 20px",
        fontFamily: "system-ui",
      }}
    >
      <h1>Saran kategori tanaman</h1>
      <p style={{ color: "#666", fontSize: 14 }}>
        Isi data tanaman, lalu AI menebak kategorinya.
      </p>

      <form onSubmit={mintaSaran}>
        <label htmlFor="judul">Judul</label>
        <input
          id="judul"
          name="judul"
          value={form.judul}
          onChange={ubah}
          style={{ width: "100%", padding: 10, marginBottom: 12 }}
        />

        <label htmlFor="nama_latin">Nama Latin</label>
        <input
          id="nama_latin"
          name="nama_latin"
          value={form.nama_latin}
          onChange={ubah}
          style={{ width: "100%", padding: 10, marginBottom: 12 }}
        />

        <label htmlFor="frekuensi_siram">Frekuensi Siram</label>
        <input
          id="frekuensi_siram"
          name="frekuensi_siram"
          value={form.frekuensi_siram}
          onChange={ubah}
          style={{ width: "100%", padding: 10, marginBottom: 12 }}
        />

        <label htmlFor="kebutuhan_cahaya">Kebutuhan Cahaya</label>
        <select
          id="kebutuhan_cahaya"
          name="kebutuhan_cahaya"
          value={form.kebutuhan_cahaya}
          onChange={ubah}
          style={{ width: "100%", padding: 10, marginBottom: 16 }}
        >
          <option value="Teduh">Teduh</option>
          <option value="Sedang">Sedang</option>
          <option value="Penuh">Penuh</option>
        </select>

        <button
          type="submit"
          disabled={memuat || form.judul.trim().length < 3}
        >
          {memuat ? "Menebak…" : "Minta saran"}
        </button>
        {memuat && (
          <button type="button" onClick={batalkan} style={{ marginLeft: 8 }}>
            Batalkan
          </button>
        )}
      </form>

      {memuat && (
        <p role="status">
          Sedang menebak… {detik} detik berlalu (perkiraan 3–10 detik)
        </p>
      )}

      {galat && (
        <p role="alert" style={{ color: "#b00020" }}>
          {galat}
        </p>
      )}

      {hasil && (
        <section style={{ marginTop: 24 }}>
          <p
            style={{
              fontSize: 12,
              color: "#8a6d00",
              background: "#fff8e1",
              padding: "4px 8px",
              borderRadius: 4,
              display: "inline-block",
            }}
          >
            ✦ Dibuat AI — periksa kembali sebelum dipakai
          </p>

          <p>
            Kategori disarankan: <strong>{hasil.kategori}</strong>{" "}
            <span style={{ color: "#666" }}>
              (keyakinan {Math.round(hasil.keyakinan * 100)}%)
            </span>
          </p>

          {hasil.keyakinan < 0.6 && (
            <p
              role="alert"
              style={{
                background: "#fff4e5",
                border: "1px solid #f0c48a",
                color: "#8a4b00",
                padding: "8px 12px",
                borderRadius: 6,
                fontSize: 14,
              }}
            >
              ⚠ Keyakinan rendah. Tambahkan nama latin atau frekuensi siram agar
              saran lebih tepat, lalu periksa sendiri sebelum dipakai.
            </p>
          )}

          <label htmlFor="alasan">Alasan (bisa diedit)</label>
          <textarea
            id="alasan"
            value={hasil.alasan}
            onChange={(e) => setHasil({ ...hasil, alasan: e.target.value })}
            rows={3}
            style={{ width: "100%", padding: 8 }}
          />

          <div style={{ marginTop: 12 }}>
            <button type="button" onClick={pakaiSaran}>
              Pakai saran ini
            </button>
            <span style={{ marginLeft: 8, color: "#666", fontSize: 13 }}>
              {terpakai
                ? `Kategori "${hasil.kategori}" sudah dipakai.`
                : "Kategori belum diubah."}
            </span>
          </div>
        </section>
      )}
    </main>
  );
}