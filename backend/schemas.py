
from pydantic import BaseModel

class LikeSchema(BaseModel):
    breed: str
    image_url: str
