from sqlalchemy import create_engine, Column, Integer, String, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import bcrypt
import os

# Use absolute path in container
SQLITE_DATABASE_URL = "sqlite:////app/students.db"

# SQLAlchemy engine and session setup for SQLite
engine = create_engine(
    SQLITE_DATABASE_URL, 
    connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Define User models
class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

# Define Student model
class Student(Base):
    __tablename__ = "students"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    student_id = Column(String, unique=True, index=True)
    age = Column(Integer)
    student_class = Column(String)
    year_enrolled = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)

# Create database tables
Base.metadata.create_all(bind=engine)

# Initialize the database with default data (admin user and dummy students)
def init_db():
    """Initialize the database with default data"""
    db = SessionLocal()
    try:
        # Create admin user if it doesn't exist
        admin_user = db.query(User).filter(User.username == "admin").first()
        if not admin_user:
            hashed_password = bcrypt.hashpw("admin123".encode('utf-8'), bcrypt.gensalt())
            admin_user = User(username="admin", hashed_password=hashed_password.decode('utf-8'))
            db.add(admin_user)
            print("✅ Default admin user created: admin/admin123")
        
        # Create dummy students if none exist
        student_count = db.query(Student).count()
        if student_count == 0:
            print("📋 Creating dummy students...")
            create_dummy_students(db)
            print(f"✅ Created 10 dummy students")
        else:
            print(f"📊 Database has {student_count} students")
            
        db.commit()
    except Exception as e:
        print(f"❌ Error initializing database: {e}")
        db.rollback()
    finally:
        db.close()

# Function to create dummy student data
def create_dummy_students(db):
    """Create dummy student data"""
    from datetime import datetime, timedelta
    import random
    
    classes = ["10A", "10B", "11A", "11B", "12A", "12B", "9A", "9B"]
    first_names = ["John", "Jane", "Michael", "Emily", "David", "Sarah", "Robert", "Lisa", "James", "Jennifer"]
    last_names = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"]
    
    students = []
    
    for i in range(1, 11):
        # Create creation dates that span across different times
        created_at = datetime.utcnow() - timedelta(days=random.randint(1, 365))
        
        student = Student(
            name=f"{random.choice(first_names)} {random.choice(last_names)}",
            student_id=f"S{10000 + i}",
            age=random.randint(12, 18),
            student_class=random.choice(classes),
            year_enrolled=random.randint(2020, 2024),
            created_at=created_at
        )
        students.append(student)
    
    db.add_all(students)

# Initialize the database when this module is imported
init_db()