
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi.middleware.cors import CORSMiddleware

import models
from database import get_db
from schemas import StudentCreate,StudentUpdate

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:3000",
    "https://student-management-system-nu-sage.vercel.app"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Student Management System"}

@app.post("/students")
def create_student(student: StudentCreate, db: Session = Depends(get_db)):
    new_student = models.Student(**student.model_dump())

    db.add(new_student)

    try:
        db.commit()
        db.refresh(new_student)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Roll number or email already exists"
        )

    return new_student
@app.get("/students")
def get_student(db:Session=Depends(get_db)):
    return db.query(models.Student).all()
@app.get("/students/{student_id}")
def get_student(student_id:int,db:Session=Depends(get_db)):
    student=db.query(models.Student).filter(
        models.Student.id==student_id
    ).first()
    if student is None:
        raise HTTPException(status_code=404,detail="student not found")
    return student
@app.put("/students/{student_id}")
def update_student(
    student_id: int,
    student: StudentUpdate,
    db: Session = Depends(get_db)
):
    existing_student = db.query(models.Student).filter(
        models.Student.id == student_id
    ).first()

    if existing_student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    existing_student.name = student.name
    existing_student.roll_number = student.roll_number
    existing_student.email = student.email
    existing_student.course = student.course
    existing_student.year = student.year

    try:
        db.commit()
        db.refresh(existing_student)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Roll number or email already exists"
        )

    return existing_student
@app.delete("/students/{student_id}")
def delete_student(
    student_id: int,
    db: Session = Depends(get_db)
):
    student = db.query(models.Student).filter(
        models.Student.id == student_id
    ).first()

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    db.delete(student)
    db.commit()

    return {"message": "Student deleted successfully"}
