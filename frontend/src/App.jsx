
import { Routes, Route } from "react-router-dom";

// Common pages
import Landing from "./pages/Landing/Landing";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

// Elderly pages
import ElderlyDashboard from "./pages/Elderly/ElderlyDashboard";
import FindCaregiver from "./pages/Elderly/FindCaregiver";
import BookingPage from "./pages/Elderly/BookingPage";
import MyBookings from "./pages/Elderly/MyBookings";
import VoiceAssistant from "./pages/Elderly/VoiceAssistant";
import ElderlyProfile from "./pages/Elderly/ElderlyProfile";
import ElderlySettings from "./pages/Elderly/ElderlySettings";
import ElderlyNotifications from "./pages/Elderly/ElderlyNotifications";

// Caregiver pages
import CaregiverDashboard from "./pages/Caregiver/CaregiverDashboard";
import CaregiverProfile from "./pages/Caregiver/CaregiverProfile";
import CaregiverAvailability from "./pages/Caregiver/CaregiverAvailability";
import CaregiverSettings from "./pages/Caregiver/CaregiverSettings";
import CaregiverEarnings from "./pages/Caregiver/CaregiverEarnings";
import CaregiverReviews from "./pages/Caregiver/CaregiverReviews";
import CaregiverSchedule from "./pages/Caregiver/CaregiverSchedule";

// Family pages
import FamilyDashboard from "./pages/Family/FamilyDashboard";
import ElderlyDetails from "./pages/Family/ElderlyDetails";
import FamilyBookings from "./pages/Family/FamilyBookings";
import FamilyNotifications from "./pages/Family/FamilyNotifications";
import FamilySettings from "./pages/Family/FamilySettings";

// Admin pages
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ManageUsers from "./pages/Admin/ManageUsers";
import ManageCaregivers from "./pages/Admin/ManageCaregivers";
import ManageBookings from "./pages/Admin/ManageBookings";
import AdminSettings from './pages/Admin/AdminSettings'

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
  );
}

function App() {
  return (
    <Routes>
      {/* Common routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/forgot-password"
        element={<ComingSoon page="Forgot Password" />}
      />

      {/* Elderly routes */}
      <Route path="/elderly/dashboard" element={<ElderlyDashboard />} />
      <Route path="/elderly/caregivers" element={<FindCaregiver />} />
      <Route path="/elderly/book-caregiver" element={<BookingPage />} />
      <Route path="/elderly/bookings" element={<MyBookings />} />
      <Route path="/elderly/voice-assistant" element={<VoiceAssistant />} />
      <Route path="/elderly/profile" element={<ElderlyProfile />} />
      <Route path="/elderly/settings" element={<ElderlySettings />} />
      <Route path="/elderly/notifications" element={<ElderlyNotifications />} />

      {/* Caregiver routes */}
      <Route path="/caregiver/dashboard" element={<CaregiverDashboard />} />
      <Route path="/caregiver/profile" element={<CaregiverProfile />} />
      <Route path="/caregiver/availability" element={<CaregiverAvailability />} />
      <Route path="/caregiver/settings" element={<CaregiverSettings />} />
      <Route path="/caregiver/earnings" element={<CaregiverEarnings />} />
      <Route path="/caregiver/reviews" element={<CaregiverReviews />} />
      <Route path="/caregiver/schedule" element={<CaregiverSchedule />} />

      {/* Family routes */}
      <Route path="/family/dashboard" element={<FamilyDashboard />} />
      <Route path="/family/elderly-details" element={<ElderlyDetails />} />
      <Route path="/family/bookings" element={<FamilyBookings />} />
      <Route path="/family/notifications" element={<FamilyNotifications />} />
      <Route path="/family/settings" element={<FamilySettings />} />

      {/* Admin routes */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/users" element={<ManageUsers />} />
      <Route path="/admin/caregivers" element={<ManageCaregivers />} />
      <Route path="/admin/bookings" element={<ManageBookings />} />
      <Route path="/admin/settings" element={<AdminSettings />} />

      {/* Fallback route - keep this last */}
      <Route
        path="*"
        element={<ComingSoon page="Page Not Found" />}
      />
    </Routes>
  );
}

export default App;
