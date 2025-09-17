import { useState } from 'react'

export default function StudentList({ students, onEdit, onDelete }) {
  const [sortOrder, setSortOrder] = useState('default') // 'default', 'earliest', 'latest'

  const getSortedStudents = () => {
    if (sortOrder === 'default') {
      return students
    }
    
    return [...students].sort((a, b) => {
      const dateA = new Date(a.created_at)
      const dateB = new Date(b.created_at)
      
      if (sortOrder === 'earliest') {
        return dateA - dateB // Oldest first
      } else {
        return dateB - dateA // Newest first
      }
    })
  }

  const sortedStudents = getSortedStudents()

  const getSortButtonText = () => {
    switch (sortOrder) {
      case 'default': return 'Sort by Date'
      case 'earliest': return 'Earliest First'
      case 'latest': return 'Latest First'
      default: return 'Sort by Date'
    }
  }

  const handleSortChange = () => {
    // Cycle through sort orders: default -> earliest -> latest -> default
    if (sortOrder === 'default') {
      setSortOrder('earliest')
    } else if (sortOrder === 'earliest') {
      setSortOrder('latest')
    } else {
      setSortOrder('default')
    }
  }

  if (students.length === 0) {
    return (
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="px-4 py-5 sm:p-6 text-center">
          <p className="text-gray-500">No students found matching your criteria.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      {/* Sort Header */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Showing {sortedStudents.length} student{sortedStudents.length !== 1 ? 's' : ''}
          </span>
          <button
            onClick={handleSortChange}
            className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
            </svg>
            {getSortButtonText()}
          </button>
        </div>
        
        {/* Sort indicator */}
        {sortOrder !== 'default' && (
          <div className="mt-2">
            <span className="text-xs text-gray-500">
              Sorted by: {sortOrder === 'earliest' ? 'Earliest to Latest' : 'Latest to Earliest'}
            </span>
          </div>
        )}
      </div>

      {/* Student List */}
      <ul className="divide-y divide-gray-200">
        {sortedStudents.map((student) => (
          <li key={student.id}>
            <div className="px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-indigo-600 truncate">
                    {student.name}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    ID: {student.student_id} | Age: {student.age} | Class: {student.student_class} | Year: {student.year_enrolled}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Added: {new Date(student.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => onEdit(student)}
                    className="text-indigo-600 hover:text-indigo-900 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(student.id)}
                    className="text-red-600 hover:text-red-900 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}