import re
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import and_, func
from typing import List, Optional
from datetime import datetime

from database import SessionLocal, Student
from models import StudentCreate, Student as StudentModel

router = APIRouter(prefix="/students", tags=["students"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Get all students with optional filters
@router.get("/", response_model=List[StudentModel])
async def get_students(
    skip: int = 0,
    limit: int = 100,
    name: Optional[str] = Query(None),
    student_id: Optional[str] = Query(None),
    age: Optional[int] = Query(None),
    student_class: Optional[str] = Query(None),
    year_enrolled: Optional[int] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Student)
    
    # Apply filters if provided
    filters = []
    if name:
        filters.append(Student.name.ilike(f"%{name}%"))
    if student_id:
        filters.append(Student.student_id.ilike(f"%{student_id}%"))
    if age:
        filters.append(Student.age == age)
    if student_class:
        filters.append(Student.student_class.ilike(f"%{student_class}%"))
    if year_enrolled:
        filters.append(Student.year_enrolled == year_enrolled)
    
    if filters:
        query = query.filter(and_(*filters))
    
    students = query.offset(skip).limit(limit).all()
    return students

# Get a specific student by ID
@router.get("/{student_id}", response_model=StudentModel)
async def get_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == student_id).first()
    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

# Create a new student with validations
@router.post("/", response_model=StudentModel, status_code=status.HTTP_201_CREATED)
async def create_student(student: StudentCreate, db: Session = Depends(get_db)):
    # Validate student ID format
    if not re.match(r'^S\d+$', student.student_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Student ID must start with 'S' followed by numbers"
        )
    
    # Validate age range
    if student.age < 5 or student.age > 21:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Age must be between 5 and 21"
        )
    
    # Validate year enrolled
    current_year = datetime.now().year
    if student.year_enrolled < 2000 or student.year_enrolled > current_year:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Year enrolled must be between 2000 and {current_year}"
        )
    
    # Check if student ID already exists
    db_student = db.query(Student).filter(Student.student_id == student.student_id).first()
    if db_student:
        raise HTTPException(status_code=400, detail="Student ID already exists")
    
    db_student = Student(
        name=student.name,
        student_id=student.student_id,
        age=student.age,
        student_class=student.student_class,
        year_enrolled=student.year_enrolled
    )
    db.add(db_student)
    db.commit()
    db.refresh(db_student)
    return db_student

# Update an existing student with validations
@router.put("/{student_id}", response_model=StudentModel)
async def update_student(student_id: int, student: StudentCreate, db: Session = Depends(get_db)):
    db_student = db.query(Student).filter(Student.id == student_id).first()
    if db_student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Check if student ID is being changed to one that already exists
    if student.student_id != db_student.student_id:
        existing_student = db.query(Student).filter(Student.student_id == student.student_id).first()
        if existing_student:
            raise HTTPException(status_code=400, detail="Student ID already exists")
    
    db_student.name = student.name
    db_student.student_id = student.student_id
    db_student.age = student.age
    db_student.student_class = student.student_class
    db_student.year_enrolled = student.year_enrolled
    
    db.commit()
    db.refresh(db_student)
    return db_student
# Delete a student by ID
@router.delete("/{student_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == student_id).first()
    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    
    db.delete(student)
    db.commit()
    return {"message": "Student deleted successfully"}

# Get statistics: total number of students registered in the current year
@router.get("/stats/new-students-current-year")
async def get_new_students_current_year(db: Session = Depends(get_db)):
    current_year = datetime.now().year
    count = db.query(Student).filter(Student.year_enrolled == current_year).count()
    return {"count": count}