import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';

const DASHBOARD_PATHS = {
  patient: '/dashboard/patient',
  doctor: '/dashboard/doctor',
  admin: '/dashboard/admin',
};

function ProtectedRoute({ allowedRoles = [], requireApproved = false }) {
  const { currentUser, userProfile, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
      </div>
    );
  }

  if (!currentUser) return <Navigate to="/login" replace />;

  if (!allowedRoles.includes(userProfile?.role)) {
    return <Navigate to={DASHBOARD_PATHS[userProfile?.role] || '/'} replace />;
  }

  if (requireApproved && userProfile?.role === 'doctor' && userProfile?.approvalStatus !== 'approved') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="h-16 w-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="h-8 w-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Account Pending Approval</h1>
          <p className="text-gray-500">Your doctor account is under review. You'll be notified once an admin approves your account.</p>
        </div>
      </div>
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
