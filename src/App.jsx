import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/layout/ProtectedRoute.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';

// Public pages
import LandingPage from './pages/public/LandingPage.jsx';
import DoctorListingPage from './pages/public/DoctorListingPage.jsx';
import LoginPage from './pages/public/LoginPage.jsx';
import RegisterPage from './pages/public/RegisterPage.jsx';

// Patient pages
import PatientDashboard from './pages/patient/PatientDashboard.jsx';
import BookingPage from './pages/patient/BookingPage.jsx';

// Doctor pages
import DoctorDashboard from './pages/doctor/DoctorDashboard.jsx';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard.jsx';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/doctors" element={<DoctorListingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute allowedRoles={['patient']} />}>
            <Route path="/dashboard/patient" element={<PatientDashboard />} />
            <Route path="/book/:doctorId" element={<BookingPage />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['doctor']} requireApproved />}>
            <Route path="/dashboard/doctor" element={<DoctorDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
