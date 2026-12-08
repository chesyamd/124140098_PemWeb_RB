from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from .database import get_db
from .models import Item, Kategori

app = FastAPI(title="API Koleksi Tanaman Hias")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:4173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

CAHAYA = ("Teduh", "Sedang", "Penuh")

class ItemIn(BaseModel):
    judul: str = Field(min_length=3, max_length=80)
    kategori_id: int = Field(ge=1)
    nama_latin: str | None = Field(default=None, max_length=100)
    frekuensi_siram: str = Field(min_length=1, max_length=60)
    kebutuhan_cahaya: str

    @field_validator("kebutuhan_cahaya")
    @classmethod
    def cek_cahaya(cls, v):
        if v not in CAHAYA:
            raise ValueError(f"kebutuhan_cahaya harus salah satu dari {CAHAYA}")
        return v

class ItemOut(ItemIn):
    id: int
    kategori: str

class KategoriOut(BaseModel):
    id: int
    nama: str

def ke_out(item: Item) -> dict:
    return {
        "id": item.id,
        "judul": item.judul,
        "kategori_id": item.kategori_id,
        "kategori": item.kategori.nama,
        "nama_latin": item.nama_latin,
        "frekuensi_siram": item.frekuensi_siram,
        "kebutuhan_cahaya": item.kebutuhan_cahaya,
    }

@app.get("/")
def beranda():
    return {"pesan": "API Koleksi Tanaman Hias berjalan"}

@app.get("/kategori", response_model=list[KategoriOut])
def daftar_kategori(db: Session = Depends(get_db)):
    return db.scalars(select(Kategori).order_by(Kategori.id)).all()

@app.get("/item", response_model=list[ItemOut])
def daftar_item(kategori_id: int | None = None, db: Session = Depends(get_db)):
    q = select(Item).options(joinedload(Item.kategori)).order_by(Item.id)
    if kategori_id is not None:
        q = q.where(Item.kategori_id == kategori_id)
    return [ke_out(i) for i in db.scalars(q).all()]

@app.get("/item/{item_id}", response_model=ItemOut)
def detail_item(item_id: int, db: Session = Depends(get_db)):
    item = db.scalar(select(Item).options(joinedload(Item.kategori)).where(Item.id == item_id))
    if item is None:
        raise HTTPException(404, "Item tidak ditemukan")
    return ke_out(item)

@app.post("/item", response_model=ItemOut, status_code=201)
def tambah_item(data: ItemIn, db: Session = Depends(get_db)):
    if db.get(Kategori, data.kategori_id) is None:
        raise HTTPException(422, f"kategori_id {data.kategori_id} tidak ada")
    baru = Item(**data.model_dump())
    db.add(baru)
    db.commit()
    db.refresh(baru)
    return ke_out(baru)

@app.put("/item/{item_id}", response_model=ItemOut)
def ubah_item(item_id: int, data: ItemIn, db: Session = Depends(get_db)):
    item = db.get(Item, item_id)
    if item is None:
        raise HTTPException(404, "Item tidak ditemukan")
    if db.get(Kategori, data.kategori_id) is None:
        raise HTTPException(422, f"kategori_id {data.kategori_id} tidak ada")
    for k, v in data.model_dump().items():
        setattr(item, k, v)
    db.commit()
    db.refresh(item)
    return ke_out(item)

@app.delete("/item/{item_id}", status_code=204)
def hapus_item(item_id: int, db: Session = Depends(get_db)):
    item = db.get(Item, item_id)
    if item is None:
        raise HTTPException(404, "Item tidak ditemukan")
    db.delete(item)
    db.commit()