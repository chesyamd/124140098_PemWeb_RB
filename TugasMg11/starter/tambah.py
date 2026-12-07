from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import engine
from app.models import Matkul

with Session(engine) as db:
    sudah_ada = db.scalar(select(Matkul).where(Matkul.kode == "IF25-22031"))

    if sudah_ada is None:
        db.add(Matkul(kode="IF25-22031", nama="Sistem Informasi", sks=3))
        # db.commit()   
        print("Data ditambahkan (TANPA commit).")
    else:
        print("Data sudah ada, dilewati.")

    total = db.scalar(select(Matkul).where(Matkul.kode == "IF25-22031"))
    print("Di database:", total.id, total.kode, total.nama, total.sks)