import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'
import './Tambah.css'

const AWAL = {
  judul: '',
  kategori_id: 1,
  namaLatin: '',
  frekuensiSiram: '',
  kebutuhanCahaya: 'Teduh',
}
export default function Tambah() {
  const { tambah } = useKoleksi()
  const navigate = useNavigate()
  const [form, setForm] = useState(AWAL)
  const [galat, setGalat] = useState('')

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const simpan = async (e) => {
    e.preventDefault()
    setGalat('')
    if (form.judul.trim().length < 3) {
      setGalat('Judul wajib diisi, minimal 3 karakter.')
      return
    }
    try {
      await tambah({ ...form, judul: form.judul.trim(), kategori_id: Number(form.kategori_id) })
      navigate('/koleksi')
    } catch (err) {
      setGalat(err.message)
    }
  }

  return (
    <form className="formulir" onSubmit={simpan} noValidate>
      <h1>Tambah Koleksi</h1>

      <label htmlFor="judul">Judul</label>
      <input id="judul" name="judul" value={form.judul} onChange={ubah} />
      {galat && <p role="alert">{galat}</p>}

      <label htmlFor="kategori_id">Kategori</label>
      <select id="kategori_id" name="kategori_id" value={form.kategori_id} onChange={ubah}>
        <option value="1">Daun</option>
        <option value="2">Bunga</option>
        <option value="3">Sukulen &amp; Kaktus</option>
      </select>

      <label htmlFor="namaLatin">Nama Latin</label>
      <input id="namaLatin" name="namaLatin" value={form.namaLatin} onChange={ubah} />

      <label htmlFor="frekuensiSiram">Frekuensi Siram</label>
      <input id="frekuensiSiram" name="frekuensiSiram" value={form.frekuensiSiram} onChange={ubah}/>

      <label htmlFor="kebutuhanCahaya">Kebutuhan Cahaya</label>
      <select id="kebutuhanCahaya" name="kebutuhanCahaya" value={form.kebutuhanCahaya} onChange={ubah}>
        <option value="Teduh">Teduh</option>
        <option value="Sedang">Sedang</option>
        <option value="Penuh">Penuh</option>
      </select>

      <button id="idSimpan" type="submit">Simpan</button>
    </form>
  )
}