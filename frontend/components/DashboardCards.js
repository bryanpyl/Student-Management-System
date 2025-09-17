import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

export default function DashboardCards() {
  const [currentDateTime, setCurrentDateTime] = useState(new Date())
  const [newStudentsCount, setNewStudentsCount] = useState(0)
  const { user, token } = useAuth()

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setCurrentDateTime(new Date())
    }, 1000)

    // Fetch new students count
    const fetchNewStudentsCount = async () => {
      try {
        const response = await fetch('http://localhost:8000/students/stats/new-students-current-year', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        
        if (response.ok) {
          const data = await response.json()
          setNewStudentsCount(data.count)
        }
      } catch (error) {
        console.error('Error fetching new students count:', error)
      }
    }

    fetchNewStudentsCount()

    return () => clearInterval(timer)
  }, [token])

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }
  // Format time in 12-hour format with AM/PM
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Welcome Card */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-medium text-gray-900">Welcome back!</h3>
            <p className="text-sm text-gray-500">Hello, {user?.username}</p>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm text-gray-600">
            You're managing the student database. Use the tools below to manage student records.
          </p>
        </div>
      </div>

      {/* Date & Time Card */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-medium text-gray-900">Current Date & Time</h3>
            <p className="text-sm text-gray-500">Real-time updates</p>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-2xl font-semibold text-gray-900">{formatTime(currentDateTime)}</p>
          <p className="text-sm text-gray-600">{formatDate(currentDateTime)}</p>
        </div>
      </div>

      {/* New Students Card */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-medium text-gray-900">New Students</h3>
            <p className="text-sm text-gray-500">This year ({new Date().getFullYear()})</p>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-3xl font-bold text-blue-600">{newStudentsCount}</p>
          <p className="text-sm text-gray-600">students enrolled this year</p>
        </div>
      </div>
    </div>
  )
}