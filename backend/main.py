from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import database

from routes import auth, students

# Create FastAPI instance
app = FastAPI(title="Student Management API", version="1.0.0")

# Configure CORS (Cross-Origin Resource Sharing) middleware for frontend-backend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Specific origins
    allow_credentials=True,
    allow_methods=["*"],  # All all methods
    allow_headers=["*"],  # Allow all headers
    expose_headers=["*"]   # Expose all headers
)

# Include routers
app.include_router(auth.router)
app.include_router(students.router)

# Return basic root endpoint
@app.get("/")
async def root():
    return {"message": "Student Management System API"}