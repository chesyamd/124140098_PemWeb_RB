from sqlalchemy import Text
from sqlalchemy.orm import Mapped, mapped_column
from .database import Base

class Matkul(Base):
    __tablename__ = "matkul"

    id: Mapped[int] = mapped_column(primary_key=True)
    kode: Mapped[str] = mapped_column(unique=True)
    nama: Mapped[str] = mapped_column(Text)      # ← pakai Text, bukan default
    sks: Mapped[int]
    deskripsi: Mapped[str | None] = mapped_column(Text, default=None)