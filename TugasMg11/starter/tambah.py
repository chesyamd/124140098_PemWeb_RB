from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import engine
from app.models import Matkul

with Session(engine) as db:
    sudah_ada = db.scalar(select(Matkul).where(Matkul.kode == "IF25-22030"))

    if sudah_ada is None:
        db.add(Matkul(kode="IF25-22030", nama="Sistem Operasi", sks=3))
        db.commit()
        print("Data ditambahkan.")
    else:
        print("Data sudah ada, dilewati.")

    total = db.scalar(select(Matkul).where(Matkul.kode == "IF25-22030"))
    print("Di database:", total.id, total.kode, total.nama, total.sks)