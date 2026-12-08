import { useCallback, useEffect, useState } from 'react'
import { KoleksiContext } from './koleksiContext.js'

const API = import.meta.env.VITE_API_URL

async function ambilJson(res) {
  if (!res.ok) {
    let pesan = `Gagal memuat data (status ${res.status})`
    try {
      const galat = await res.json()
      if (typeof galat.detail === 'string') pesan = galat.detail
      else if (Array.isArray(galat.detail)) pesan = galat.detail.map((d) => d.msg).join(', ')
    } catch {
      /* biarkan pesan bawaan */
    }
    throw new Error(pesan)
  }
  return res.status === 204 ? null : res.json()
}

const dariApi = (i) => ({
  id: i.id,
  judul: i.judul,
  kategori: i.kategori,
  kategori_id: i.kategori_id,
  namaLatin: i.nama_latin,
  frekuensiSiram: i.frekuensi_siram,
  kebutuhanCahaya: i.kebutuhan_cahaya,
})

const keApi = (f) => ({
  judul: f.judul,
  kategori_id: Number(f.kategori_id),
  nama_latin: f.namaLatin,
  frekuensi_siram: f.frekuensiSiram,
  kebutuhan_cahaya: f.kebutuhanCahaya,
})

export function KoleksiProvider({ children }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const muat = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await ambilJson(await fetch(`${API}/item`))
      setItems(data.map(dariApi))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    muat()
  }, [muat])

  const tambah = async (item) => {
    const baru = await ambilJson(
      await fetch(`${API}/item`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(keApi(item)),
      }),
    )
    setItems((lama) => [...lama, dariApi(baru)])
    return baru
  }

  const hapus = async (id) => {
    await ambilJson(await fetch(`${API}/item/${id}`, { method: 'DELETE' }))
    setItems((lama) => lama.filter((item) => String(item.id) !== String(id)))
  }

  return (
    <KoleksiContext.Provider value={{ items, loading, error, tambah, hapus, muat }}>
      {children}
    </KoleksiContext.Provider>
  )
}