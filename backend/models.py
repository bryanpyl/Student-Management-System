from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import Optional

# Pydantic models for request and response validation
class StudentBase(BaseModel):
    name: str
    student_id: str
    age: int
    student_class: str
    year_enrolled: int

class StudentCreate(StudentBase):
    pass

class Student(StudentBase):
    id: int
    created_at: datetime
    
    # Updated for Pydantic V2 compatibility
    model_config = ConfigDict(from_attributes=True)

# User models for authentication
class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    created_at: datetime
    
    # Pydantic V2 compatibility
    model_config = ConfigDict(from_attributes=True)

# Token model for JWT (JSON Web Token) authentication
class Token(BaseModel):
    access_token: str
    token_type: str