# 📊 Student Management System

## 📋 Introduction
A full-stack management system built with **Next.js**, **FastAPI**, **SQLite**, and deployed on **Kubernetes** with **Docker** containers. Features a CRUD interface for managing student records with user authentication.

## ✨ Features
- **User Authentication**: Login, logout and registration
- **Student Record Management**: CRUD operation for student records
- **Advanced filtering**: Filter student by name, ID, age, class, or year enrolled
- **Sorting**: Sort student by creation date (earliest/latest)
- **Dashboard Analytics**: Welcome message, real-time clock, and student statictics
- **Docker and Kubernetes**: Containerization and orchestration for deployment

## 🏗️ Architecture
```
student-management-system/
├── frontend/               # Next.js React application
│   ├── components/         # React components
│   ├── pages/              # Next.js pages
│   ├── context/            # Authentication context
│   └── styles/             # Tailwind CSS styles
├── backend/                # FastAPI Python application
│   ├── routes/             # API endpoints
│   ├── models/             # Pydantic models
│   └── database.py         # SQLite database setup
└── kubernetes/             # Kubernetes deployment files
```

## 📋 Prerequisites
- Docker and Docker Compose
- Kubernetes (Minikube recommended for local development)
- Node.js 16+ (for local development)
- Python 3.9+ (for local development)


## 🛠️ Installation & Setup
### Option 1: Docker Compose (Development)
```bash
# Clone the repository
git clone <repository-url>
cd student-management-system

# Build and start containers
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Option 2: Kubernetes Deployment (Production)
```bash
# Build Docker images
docker build -t student-management-backend:latest ./backend
docker build -t student-management-frontend:latest ./frontend

# Load images into Minikube (if using Minikube)
minikube image load student-management-backend:latest
minikube image load student-management-frontend:latest

# Deploy to Kubernetes
kubectl apply -f kubernetes/namespace.yaml
kubectl apply -f kubernetes/backend-deployment.yaml
kubectl apply -f kubernetes/frontend-deployment.yaml
kubectl apply -f kubernetes/ingress.yaml

# Access the application
minikube service frontend-service -n student-management --url
```

## 🔐 Default Login Credentials
- Username: `admin`
- Password: `admin123`

## 🎯 API Endpoints
### Authentication
- `POST /auth/token` - Login and get access token
- `POST /auth/register` - Register new user

### Students Management
- `GET /students/` - Get all students (with optional filtering)
- `GET /students/{id}` - Get specific student
- `POST /students/` - Create new student
- `PUT /students/{id}` - Update student
- `DELETE /students/{id}` - Delete student
- `GET /students/stats/new-students-current-year` - Get new student statistics

### 🧩 Filtering Options
The system supports filtering students by:
- `Name` (partial match)
- `Student ID` (partial match)
- `Age` (exact match)
- `Class` (partial match)
- `Year enrolled` (exact match)

## 📊 Database Schema
### Students Table
- `id` (Integer, Primary Key)
- `name` (String)
- `student_id` (String, Unique)
- `age` (Integer)
- `student_class` (String)
- `year_enrolled` (Integer)
- `created_at` (DateTime)

### Users Table
- `id` (Integer, Primary Key)
- `username` (String, Unique)
- `hashed_password` (String)
- `created_at` (DateTime)



## 🔧 Configuration
### Environment Variables
#### Backend:
- `SQLITE_DATABASE_URL`: SQLite database connection string
#### Frontend:
- `NEXT_PUBLIC_API_URL`: Backend API URL

### Kubernetes Configurations
- Backend Service: ClusterIP on port 8000
- Frontend Service: LoadBalancer on port 80 (maps to 3000)
- Ingress: Routes traffic to appropriate services

## 🧪 Testing
```bash
# Test backend API
curl -X POST "http://localhost:8000/auth/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=admin&password=admin123"

# Test frontend to backend connectivity
curl http://localhost:3000
```

## 📝 Troubleshooting
### Common Issues
1. **CORS Errors**: Ensure backend CORS is configured to allow frontend origins
2. **Image Pull Errors**: Load images into Minikube with minikube image load
3. **Pod Scheduling Issues**: Check resource limits and node availability
4. **Database Issues**: Verify SQLite database file permissions

### Debug Commands
```bash
# Check pod status
kubectl get pods -n student-management

# View logs
kubectl logs -f deployment/backend-deployment -n student-management
kubectl logs -f deployment/frontend-deployment -n student-management

# Check services
kubectl get svc -n student-management

# Check ingress
kubectl get ingress -n student-management

# Debug database
kubectl exec -it deployment/backend-deployment -n student-management -- python -c "
from database import SessionLocal
db = SessionLocal()
count = db.execute('SELECT COUNT(*) FROM students').scalar()
print(f'Total students: {count}')
"
```
## GUI (Screenshots)
### Login/registraion
![SMS-Login page](/images/sms-login.png)
### Dashboard
![SMS-Login page](/images/sms-dashboard.png)
### Create Student Record Form
![SMS-Login page](/images/sms-studentform.png)
### Filter Student Record Form
![SMS-Login page](/images/sms-filterform.png)


## 🔮 Future Enhancements
- Email notifications
- File uploads for student photos
- Advanced reporting and analytics
- Role-based access control
- Database migration to PostgreSQL


## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🆘 Support
If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the Kubernetes logs
3. Ensure all prerequisites are installed
4. Verify Docker images are built correctly

This project is for **educational purpose** only. For additional support, please open an issue in the GitHub repository.