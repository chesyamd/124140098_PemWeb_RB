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

SELECT
    m.nim,
    m.nama       AS nama_mahasiswa,
    COUNT(mk.id) AS jumlah_matkul,
    SUM(mk.sks)  AS total_sks
FROM krs k
JOIN mahasiswa m  ON m.id  = k.mahasiswa_id
JOIN matkul    mk ON mk.id = k.matkul_id
GROUP BY m.nim, m.nama
HAVING SUM(mk.sks) > 6
ORDER BY total_sks DESC;
