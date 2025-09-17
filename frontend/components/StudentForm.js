import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

export default function StudentForm({ student, onClose, onSubmit }) {
  const [name, setName] = useState('')
  const [studentId, setStudentId] = useState('')
  const [age, setAge] = useState('')
  const [studentClass, setStudentClass] = useState('')
  const [yearEnrolled, setYearEnrolled] = useState(new Date().getFullYear())
  const [errors, setErrors] = useState({})
  const { token } = useAuth()

  useEffect(() => {
    if (student) {
      setName(student.name)
      setStudentId(student.student_id)
      setAge(student.age)
      setStudentClass(student.student_class)
      setYearEnrolled(student.year_enrolled)
    }
  }, [student])

  const validateForm = () => {
    const newErrors = {}
    
    // Name validation
    if (!name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    // Student ID validation
    if (!studentId.trim()) {
      newErrors.studentId = 'Student ID is required'
    } else if (!/^S\d+$/.test(studentId)) {
      newErrors.studentId = 'Student ID must start with "S" followed by numbers'
    }
    
    // Age validation
    if (!age) {
      newErrors.age = 'Age is required'
    } else if (age < 5 || age > 21) {
      newErrors.age = 'Age must be between 5 and 21'
    }
    
    // Class validation
    if (!studentClass.trim()) {
      newErrors.studentClass = 'Class is required'
    }
    
    // Year enrolled validation
    const currentYear = new Date().getFullYear()
    if (!yearEnrolled) {
      newErrors.yearEnrolled = 'Year enrolled is required'
    } else if (yearEnrolled < 2000 || yearEnrolled > currentYear) {
      newErrors.yearEnrolled = `Year must be between 2000 and ${currentYear}`
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleStudentIdChange = (e) => {
    const value = e.target.value
    // Auto-capitalize the first letter if it's 's'
    if (value.length === 1 && value.toLowerCase() === 's') {
      setStudentId('S')
    } else {
      setStudentId(value)
    }
  }

  const handleAgeChange = (e) => {
    const value = e.target.value
    // Only allow numbers and enforce min/max
    if (value === '' || (/^\d+$/.test(value) && value >= 5 && value <= 21)) {
      setAge(value)
    }
  }

  const handleYearEnrolledChange = (e) => {
    const value = e.target.value
    const currentYear = new Date().getFullYear()
    // Only allow numbers and enforce reasonable range
    if (value === '' || (/^\d+$/.test(value) && value >= 2000 && value <= currentYear)) {
      setYearEnrolled(value)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    try {
      const url = student 
        ? `http://localhost:8000/students/${student.id}`
        : 'http://localhost:8000/students/'
      
      const method = student ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: name.trim(),
          student_id: studentId,
          age: parseInt(age),
          student_class: studentClass.trim(),
          year_enrolled: parseInt(yearEnrolled)
        })
      })
      
      if (response.ok) {
        onSubmit()
      } else {
        const errorData = await response.json()
        setErrors({ submit: errorData.detail || 'An error occurred while saving the student' })
      }
    } catch (error) {
      setErrors({ submit: 'An error occurred while saving the student' })
    }
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
      <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-1/2 lg:w-1/3 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <h3 className="text-lg font-medium text-gray-900">
            {student ? 'Edit Student' : 'Add New Student'}
          </h3>
          
          {errors.submit && (
            <div className="mt-2 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {errors.submit}
            </div>
          )}
          
          <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
            {/* Name Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                required
                className={`mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter student's full name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
              )}
            </div>
            
            {/* Student ID Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Student ID</label>
              <input
                type="text"
                required
                className={`mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                  errors.studentId ? 'border-red-500' : 'border-gray-300'
                }`}
                value={studentId}
                onChange={handleStudentIdChange}
                placeholder="S12345 (must start with S followed by numbers)"
              />
              {errors.studentId && (
                <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">Format: S followed by numbers (e.g., S12345)</p>
            </div>
            
            {/* Age Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Age</label>
              <input
                type="number"
                required
                min="5"
                max="21"
                className={`mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                  errors.age ? 'border-red-500' : 'border-gray-300'
                }`}
                value={age}
                onChange={handleAgeChange}
                placeholder="5-21"
              />
              {errors.age && (
                <p className="mt-1 text-sm text-red-600">{errors.age}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">Must be between 5 and 21 years old</p>
            </div>
            
            {/* Class Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Class</label>
              <input
                type="text"
                required
                className={`mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                  errors.studentClass ? 'border-red-500' : 'border-gray-300'
                }`}
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                placeholder="e.g., 10A, Science, Mathematics"
              />
              {errors.studentClass && (
                <p className="mt-1 text-sm text-red-600">{errors.studentClass}</p>
              )}
            </div>
            
            {/* Year Enrolled Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Year Enrolled</label>
              <input
                type="number"
                required
                min="2000"
                max={new Date().getFullYear()}
                className={`mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                  errors.yearEnrolled ? 'border-red-500' : 'border-gray-300'
                }`}
                value={yearEnrolled}
                onChange={handleYearEnrolledChange}
                placeholder={`2000-${new Date().getFullYear()}`}
              />
              {errors.yearEnrolled && (
                <p className="mt-1 text-sm text-red-600">{errors.yearEnrolled}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">Must be between 2000 and current year</p>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                {student ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}