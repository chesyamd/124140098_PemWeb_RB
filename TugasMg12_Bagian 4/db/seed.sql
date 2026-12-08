INSERT INTO kategori (nama) VALUES
    ('Daun'),
    ('Bunga'),
    ('Sukulen & Kaktus');

INSERT INTO item (kategori_id, judul, nama_latin, frekuensi_siram, kebutuhan_cahaya) VALUES
    (1, 'Janda Bolong',     'Monstera adansonii',      '1 sampai 2 kali seminggu',   'Teduh'),
    (1, 'Lidah Mertua',     'Sansevieria trifasciata', '1 sampai 2 minggu sekali',   'Sedang'),
    (1, 'Kuping Gajah',     'Anthurium crystallinum',  '2 sampai 3 kali seminggu',   'Sedang'),
    (1, 'Suplir',           'Adiantum cuneatum',       '1 sampai 2 kali sehari',     'Teduh'),
    (2, 'Mawar',            'Rosa',                    'Setiap hari',                'Penuh'),
    (2, 'Anggrek Bulan',    'Rosa',                    'Setiap hari',                'Penuh'),
    (2, 'Peach Lily',       'Spathiphyllum wallisii',  '2x seminggu',                'Sedang'),
    (3, 'Lidah Buaya',      'Aloe Vera',               '2 minggu sekali',            'Penuh'),
    (3, 'Kaktus Centong',   'Opuntia cochenillifera',  '1 sampai 2 minggu sekali',   'Penuh'),
    (3, 'Sukulen Echeveria','Echeveria elegans',       '1 sampai 2 minggu sekali',   'Penuh');