import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function FilterForm({ onClose, onFilter }) {
  const [filters, setFilters] = useState({
    name: '',
    student_id: '',
    age: '',
    student_class: '',
    year_enrolled: ''
  })
  const { token } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Build query string from non-empty filters
    const queryParams = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        queryParams.append(key, value)
      }
    })
    
    try {
      const response = await fetch(`http://localhost:8000/students/?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        onFilter(data)
        onClose()
      }
    } catch (error) {
      console.error('Error filtering students:', error)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleClear = () => {
    setFilters({
      name: '',
      student_id: '',
      age: '',
      student_class: '',
      year_enrolled: ''
    })
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
      <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-1/2 lg:w-1/3 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <h3 className="text-lg font-medium text-gray-900">
            Filter Students
          </h3>
          
          <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                name="name"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.name}
                onChange={handleChange}
                placeholder="Filter by name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Student ID</label>
              <input
                type="text"
                name="student_id"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.student_id}
                onChange={handleChange}
                placeholder="Filter by student ID"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Age</label>
              <input
                type="number"
                name="age"
                min="1"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.age}
                onChange={handleChange}
                placeholder="Filter by age"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Class</label>
              <input
                type="text"
                name="student_class"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.student_class}
                onChange={handleChange}
                placeholder="Filter by class"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Year Enrolled</label>
              <input
                type="number"
                name="year_enrolled"
                min="2000"
                max={new Date().getFullYear()}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.year_enrolled}
                onChange={handleChange}
                placeholder="Filter by year enrolled"
              />
            </div>
            
            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Clear Filters
              </button>
              
              <div className="space-x-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}