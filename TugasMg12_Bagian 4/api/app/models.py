from datetime import datetime
from sqlalchemy import ForeignKey, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .database import Base

class Kategori(Base):
    __tablename__ = "kategori"

    id: Mapped[int] = mapped_column(primary_key=True)
    nama: Mapped[str] = mapped_column(String(50), unique=True)

    items: Mapped[list["Item"]] = relationship(back_populates="kategori")

class Item(Base):
    __tablename__ = "item"

    id: Mapped[int] = mapped_column(primary_key=True)
    kategori_id: Mapped[int] = mapped_column(ForeignKey("kategori.id", ondelete="RESTRICT"))
    judul: Mapped[str] = mapped_column(String(80))
    nama_latin: Mapped[str | None] = mapped_column(String(100), default=None)
    frekuensi_siram: Mapped[str] = mapped_column(String(60))
    kebutuhan_cahaya: Mapped[str] = mapped_column(String(10))
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())

    kategori: Mapped[Kategori] = relationship(back_populates="items")