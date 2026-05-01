import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import AppointmentCard from '../../components/appointments/AppointmentCard.jsx';
import { MOCK_APPOINTMENTS } from '../../data/mockData.js';

function PatientDashboard() {
  const { userProfile } = useAuth();
  const [appointments, setAppointments] = useState(MOCK_APPOINTMENTS);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleCancel = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled' } : a));
    showToast('Appointment cancelled successfully.');
  };

  const now = new Date();
  const upcoming = appointments.filter(a =>
    (a.status === 'pending' || a.status === 'confirmed') && new Date(a.date) >= now
  );
  const past = appointments.filter(a =>
    a.status === 'completed' || a.status === 'cancelled' || new Date(a.date) < now
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium animate-fade-in">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Appointments</h1>
              <p className="text-gray-500 mt-1">Welcome back, {userProfile?.displayName}</p>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-xl transition-colors text-sm"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Book New Appointment
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total', value: appointments.length, color: 'blue' },
            { label: 'Upcoming', value: upcoming.length, color: 'green' },
            { label: 'Completed', value: appointments.filter(a => a.status === 'completed').length, color: 'indigo' },
            { label: 'Cancelled', value: appointments.filter(a => a.status === 'cancelled').length, color: 'red' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
              <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Upcoming */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Upcoming Appointments
          </h2>
          {upcoming.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcoming.map(apt => (
                <AppointmentCard key={apt.id} appointment={apt} viewAs="patient" onCancel={handleCancel} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
              <div className="text-5xl mb-3">📅</div>
              <p className="text-gray-500 mb-4">You have no upcoming appointments.</p>
              <Link to="/doctors" className="text-blue-600 font-medium hover:text-blue-700">Find a Doctor →</Link>
            </div>
          )}
        </div>

        {/* Past */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gray-400" />
            Past Appointments
          </h2>
          {past.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {past.map(apt => (
                <AppointmentCard key={apt.id} appointment={apt} viewAs="patient" />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
              <p className="text-gray-400 text-sm">No past appointments.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;
