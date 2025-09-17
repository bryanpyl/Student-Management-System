import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useRouter } from 'next/router'
import StudentForm from '../components/StudentForm'
import StudentList from '../components/StudentList'
import FilterForm from '../components/FilterForm'
import DashboardCards from '../components/DashboardCards'

export default function Dashboard() {
  const [students, setStudents] = useState([])
  const [editingStudent, setEditingStudent] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [activeFilters, setActiveFilters] = useState({})
  const { user, token, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!token) {
      router.push('/login')
      return
    }
    fetchStudents()
  }, [token, router])

  const fetchStudents = async (filters = {}) => {
    try {
      // Build query string from filters
      const queryParams = new URLSearchParams()
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          queryParams.append(key, value)
        }
      })
      
      const url = queryParams.toString() 
        ? `http://localhost:8000/students/?${queryParams}`
        : 'http://localhost:8000/students/'
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setStudents(data)
        setActiveFilters(filters)
      } else if (response.status === 401) {
        logout()
      }
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  const handleFilter = (filteredStudents) => {
    setStudents(filteredStudents)
  }

  const handleClearFilters = () => {
    setActiveFilters({})
    fetchStudents()
  }

  const handleEdit = (student) => {
    setEditingStudent(student)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this student?')) {
      try {
        const response = await fetch(`http://localhost:8000/students/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        if (response.ok) {
          fetchStudents(activeFilters) // Refresh with current filters
        } else if (response.status === 401) {
          logout()
        }
      } catch (error) {
        console.error('Error deleting student:', error)
      }
    }
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditingStudent(null)
  }

  const handleFormSubmit = () => {
    fetchStudents(activeFilters) // Refresh with current filters
    handleFormClose()
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-yellow-100">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-yellow-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Student Management System</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Welcome, {user?.username}</span>
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Section 1: Dashboard Cards */}
        <section className="mb-8">
          <DashboardCards />
        </section>

        {/* Section 2: Student Management */}
        <section>
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-2xl font-semibold text-gray-900">Student Records Management</h2>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowFilter(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
              >
                Filter Students
              </button>
              <button
                onClick={() => setShowForm(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm"
              >
                Add New Student
              </button>
            </div>
          </div>

          {/* Active filters display */}
          {Object.values(activeFilters).some(value => value) && (
            <div className="mb-4 p-3 bg-blue-50 rounded-md">
              <div className="flex items-center justify-between">
                <span className="text-blue-800 font-medium">Active Filters:</span>
                <button
                  onClick={handleClearFilters}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  Clear All
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {Object.entries(activeFilters).map(([key, value]) => {
                  if (value) {
                    return (
                      <span key={key} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                        {key}: {value}
                      </span>
                    )
                  }
                  return null
                })}
              </div>
            </div>
          )}

          <StudentList 
            students={students} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        </section>

        {/* Modals */}
        {showForm && (
          <StudentForm 
            student={editingStudent} 
            onClose={handleFormClose} 
            onSubmit={handleFormSubmit} 
          />
        )}

        {showFilter && (
          <FilterForm 
            onClose={() => setShowFilter(false)} 
            onFilter={handleFilter}
          />
        )}
      </main>
    </div>
  )
}