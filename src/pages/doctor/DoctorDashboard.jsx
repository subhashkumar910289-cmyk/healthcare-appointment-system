import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import AppointmentCard from '../../components/appointments/AppointmentCard.jsx';
import Avatar from '../../components/common/Avatar.jsx';

const DOCTOR_APPOINTMENTS = [
  { id: 'd1', patientId: 'p1', patientName: 'John Doe', patientPhoto: null, doctorId: 'doctor1', doctorName: 'Dr. Sarah Johnson', doctorSpecialty: 'Cardiology', date: '2026-05-10', timeSlot: '10:00–10:30', status: 'pending', referenceNumber: 'APT-101' },
  { id: 'd2', patientId: 'p2', patientName: 'Jane Smith', patientPhoto: null, doctorId: 'doctor1', doctorName: 'Dr. Sarah Johnson', doctorSpecialty: 'Cardiology', date: '2026-05-12', timeSlot: '11:00–11:30', status: 'pending', referenceNumber: 'APT-102' },
  { id: 'd3', patientId: 'p3', patientName: 'Ali Khan', patientPhoto: null, doctorId: 'doctor1', doctorName: 'Dr. Sarah Johnson', doctorSpecialty: 'Cardiology', date: '2026-05-08', timeSlot: '09:00–09:30', status: 'confirmed', referenceNumber: 'APT-103' },
  { id: 'd4', patientId: 'p4', patientName: 'Sara Lee', patientPhoto: null, doctorId: 'doctor1', doctorName: 'Dr. Sarah Johnson', doctorSpecialty: 'Cardiology', date: '2026-04-20', timeSlot: '14:00–14:30', status: 'completed', referenceNumber: 'APT-104' },
];

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30'];

function DoctorDashboard() {
  const { userProfile } = useAuth();
  const [appointments, setAppointments] = useState(DOCTOR_APPOINTMENTS);
  const [activeTab, setActiveTab] = useState('appointments');
  const [availability, setAvailability] = useState({ Mon: ['09:00', '10:00', '14:00'], Wed: ['09:30', '11:00'], Fri: ['10:00', '15:00'] });
  const [toast, setToast] = useState('');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const handleAccept = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'confirmed' } : a));
    showToast('Appointment confirmed!');
  };

  const handleReject = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled' } : a));
    showToast('Appointment rejected.');
  };

  const toggleSlot = (day, slot) => {
    setAvailability(prev => {
      const daySlots = prev[day] || [];
      const updated = daySlots.includes(slot) ? daySlots.filter(s => s !== slot) : [...daySlots, slot];
      return { ...prev, [day]: updated };
    });
  };

  const pending = appointments.filter(a => a.status === 'pending');
  const confirmed = appointments.filter(a => a.status === 'confirmed');
  const past = appointments.filter(a => a.status === 'completed' || a.status === 'cancelled');

  return (
    <div className="min-h-screen bg-gray-50">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Avatar src={userProfile?.photoURL} name={userProfile?.displayName} size="lg" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{userProfile?.displayName || 'Doctor'}</h1>
              <p className="text-blue-600 font-medium">Cardiology</p>
              <span className="inline-flex items-center gap-1 text-xs text-green-700 bg-green-100 px-2 py-0.5 rounded-full mt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Active
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-6 border-b border-gray-100">
            {[['appointments', 'Appointments'], ['availability', 'Manage Availability']].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === key ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'appointments' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Pending', value: pending.length, color: 'yellow' },
                { label: 'Confirmed', value: confirmed.length, color: 'green' },
                { label: 'Completed', value: past.filter(a => a.status === 'completed').length, color: 'blue' },
                { label: 'Total', value: appointments.length, color: 'indigo' },
              ].map(s => (
                <div key={s.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
                  <p className={`text-2xl font-bold text-${s.color}-600`}>{s.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Pending */}
            {pending.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-yellow-500" /> Pending Requests ({pending.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pending.map(apt => <AppointmentCard key={apt.id} appointment={apt} viewAs="doctor" onAccept={handleAccept} onReject={handleReject} />)}
                </div>
              </div>
            )}

            {/* Confirmed */}
            {confirmed.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" /> Confirmed ({confirmed.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {confirmed.map(apt => <AppointmentCard key={apt.id} appointment={apt} viewAs="doctor" />)}
                </div>
              </div>
            )}

            {/* Past */}
            {past.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-gray-400" /> Past
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {past.map(apt => <AppointmentCard key={apt.id} appointment={apt} viewAs="doctor" />)}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'availability' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Weekly Availability</h2>
            <p className="text-sm text-gray-500 mb-6">Click time slots to toggle your availability for each day.</p>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-left text-sm font-medium text-gray-500 pb-3 pr-4">Time</th>
                    {DAYS.filter(d => !['Sun', 'Sat'].includes(d)).map(day => (
                      <th key={day} className="text-center text-sm font-medium text-gray-700 pb-3 px-2">{day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TIME_SLOTS.map(slot => (
                    <tr key={slot} className="border-t border-gray-50">
                      <td className="py-2 pr-4 text-sm text-gray-500 font-medium">{slot}</td>
                      {DAYS.filter(d => !['Sun', 'Sat'].includes(d)).map(day => {
                        const isActive = (availability[day] || []).includes(slot);
                        return (
                          <td key={day} className="py-2 px-2 text-center">
                            <button
                              onClick={() => toggleSlot(day, slot)}
                              className={`h-8 w-16 rounded-lg text-xs font-medium transition-all ${isActive ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                            >
                              {isActive ? 'Open' : '—'}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={() => showToast('Availability saved!')} className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-xl transition-colors text-sm">
                Save Availability
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DoctorDashboard;
