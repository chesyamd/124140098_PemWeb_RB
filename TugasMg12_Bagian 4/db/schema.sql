DROP TABLE IF EXISTS item;
DROP TABLE IF EXISTS kategori;

CREATE TABLE kategori (
    id    SERIAL PRIMARY KEY,
    nama  VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE item (
    id                SERIAL PRIMARY KEY,
    kategori_id       INTEGER NOT NULL REFERENCES kategori(id) ON DELETE RESTRICT,
    judul             VARCHAR(80) NOT NULL CHECK (length(judul) >= 3),
    nama_latin        VARCHAR(100),
    frekuensi_siram   VARCHAR(60) NOT NULL,
    kebutuhan_cahaya  VARCHAR(10) NOT NULL
                      CHECK (kebutuhan_cahaya IN ('Teduh', 'Sedang', 'Penuh')),
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_item_kategori ON item(kategori_id);