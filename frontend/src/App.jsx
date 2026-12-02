
import { Routes, Route } from 'react-router-dom'
import FindCaregiver from './pages/Elderly/FindCaregiver'
import Landing from './pages/Landing/Landing'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import ElderlyDashboard from './pages/Elderly/ElderlyDashboard'
import BookingPage from './pages/Elderly/BookingPage'
import MyBookings from './pages/Elderly/MyBookings'
import CaregiverDashboard from './pages/Caregiver/CaregiverDashboard'

function ComingSoon({ page }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F3EE]">
      <h1 className="text-3xl font-bold text-[#171A1F]">
        ElderCare
      </h1>
      <p className="mt-3 text-gray-600">
        {page} page is coming soon.
      </p>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/elderly/dashboard"
        element={<ElderlyDashboard />}
      />
      <Route
  path="/elderly/caregivers"
  element={<FindCaregiver />}
/>
<Route
  path="/elderly/book-caregiver"
  element={<BookingPage />}
/>
<Route path="/elderly/bookings" element={<MyBookings />} />
    <Route
  path="/caregiver/dashboard"
  element={<CaregiverDashboard />}
/>

      <Route
        path="/forgot-password"
        element={<ComingSoon page="Forgot Password" />}
      />

      <Route
        path="*"
        element={<ComingSoon page="Page Not Found" />}
      />
    </Routes>
  )
}

export default App
