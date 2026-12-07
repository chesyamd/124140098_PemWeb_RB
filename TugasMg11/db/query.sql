SELECT
    m.nim,
    m.nama   AS nama_mahasiswa,
    mk.kode,
    mk.nama  AS nama_matkul,
    mk.sks,
    k.semester
FROM krs k
JOIN mahasiswa m  ON m.id  = k.mahasiswa_id
JOIN matkul    mk ON mk.id = k.matkul_id
WHERE k.semester = 3
ORDER BY m.nim, mk.kode;