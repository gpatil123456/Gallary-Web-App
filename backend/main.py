from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import Base, engine, get_db
from models import Like, Viewed
from schemas import LikeSchema
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/like")
def like_image(data: LikeSchema, db: Session = Depends(get_db)):
    like = Like(**data.dict())
    db.add(like)
    db.commit()
    return {"msg": "liked"}

@app.delete("/like")
def unlike(image_url: str, db: Session = Depends(get_db)):
    db.query(Like).filter(Like.image_url == image_url).delete()
    db.commit()
    return {"msg": "unliked"}

@app.get("/likes")
def get_likes(db: Session = Depends(get_db)):
    return db.query(Like).all()

# ✅ FIXED VIEWED API
@app.post("/viewed")
def add_viewed(breed: str, db: Session = Depends(get_db)):
    db.add(Viewed(breed=breed))
    db.commit()

    subquery = (
        db.query(Viewed.id)
        .order_by(Viewed.viewed_at.desc())
        .offset(5)
        .subquery()
    )

    db.query(Viewed).filter(Viewed.id.in_(subquery)).delete(synchronize_session=False)
    db.commit()

    return {"msg": "added"}

@app.get("/viewed")
def get_viewed(db: Session = Depends(get_db)):
    return db.query(Viewed).order_by(Viewed.viewed_at.desc()).limit(5).all()
