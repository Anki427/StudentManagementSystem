
from pydantic import BaseModel,EmailStr

class StudentCreate(BaseModel):
    name: str
    roll_number: str
    email: EmailStr
    course: str
    year: str
class StudentUpdate(BaseModel):
    name: str
    roll_number: str
    email: EmailStr
    course: str
    year: str