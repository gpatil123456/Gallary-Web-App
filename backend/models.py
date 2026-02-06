
from sqlalchemy import Column, Integer, String, DateTime, func
from database import Base

class Like(Base):
    __tablename__ = "likes"
    id = Column(Integer, primary_key=True)
    breed = Column(String)
    image_url = Column(String, unique=True)

class Viewed(Base):
    __tablename__ = "viewed"
    id = Column(Integer, primary_key=True)
    breed = Column(String)
    viewed_at = Column(DateTime, server_default=func.now())
