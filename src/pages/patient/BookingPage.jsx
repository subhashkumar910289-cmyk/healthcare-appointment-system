import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import { MOCK_DOCTORS, MOCK_AVAILABILITY } from '../../data/mockData.js';
import Button from '../../components/common/Button.jsx';
import Avatar from '../../components/common/Avatar.jsx';

function BookingPage() {
  const { doctorId } = useParams();
  const { userProfile } = useAuth();
  const navigate = useNavigate();

  const doctor = MOCK_DOCTORS.find(d => d.id === doctorId);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refNumber] = useState('APT-' + Math.floor(1000 + Math.random() * 9000));

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Doctor not found.</p>
          <Link to="/doctors" className="text-blue-600 hover:text-blue-700">← Back to Doctors</Link>
        </div>
      </div>
    );
  }

  const availableDates = Object.keys(MOCK_AVAILABILITY);
  const slotsForDate = selectedDate ? (MOCK_AVAILABILITY[selectedDate] || []) : [];

  const handleBook = () => {
    if (!selectedDate || !selectedSlot) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setConfirmed(true);
    }, 1200);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-md w-full text-center">
          <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Appointment Booked!</h2>
          <p className="text-gray-500 mb-6">Your appointment request has been sent.</p>
          <div className="bg-gray-50 rounded-xl p-4 text-left space-y-3 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Doctor</span>
              <span className="font-medium text-gray-900">{doctor.displayName}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Specialty</span>
              <span className="font-medium text-gray-900">{doctor.specialty}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Date</span>
              <span className="font-medium text-gray-900">{new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Time</span>
              <span className="font-medium text-gray-900">{selectedSlot.startTime} – {selectedSlot.endTime}</span>
            </div>
            <div className="flex justify-between text-sm border-t border-gray-200 pt-3">
              <span className="text-gray-500">Reference</span>
              <span className="font-bold text-blue-600">{refNumber}</span>
            </div>
          </div>
          <Button onClick={() => navigate('/dashboard/patient')} fullWidth>Go to Dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link to="/doctors" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Doctors
        </Link>

        {/* Doctor Info */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <div className="flex items-center gap-4">
            <Avatar src={doctor.photoURL} name={doctor.displayName} size="lg" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">{doctor.displayName}</h1>
              <p className="text-blue-600 font-medium">{doctor.specialty}</p>
              <p className="text-sm text-gray-500">{doctor.yearsOfExperience} years experience · ⭐ {doctor.rating}</p>
            </div>
          </div>
        </div>

        {/* Date Selection */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select a Date</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {availableDates.map(date => {
              const d = new Date(date);
              return (
                <button
                  key={date}
                  onClick={() => { setSelectedDate(date); setSelectedSlot(null); }}
                  className={`p-3 rounded-xl border-2 text-center transition-all ${selectedDate === date ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}
                >
                  <p className="text-xs text-gray-500">{d.toLocaleDateString('en-US', { weekday: 'short' })}</p>
                  <p className="text-lg font-bold text-gray-900">{d.getDate()}</p>
                  <p className="text-xs text-gray-500">{d.toLocaleDateString('en-US', { month: 'short' })}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slot Selection */}
        {selectedDate && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Select a Time Slot</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {slotsForDate.map(slot => (
                <button
                  key={slot.slotId}
                  disabled={slot.isBooked}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2.5 px-3 rounded-xl border-2 text-sm font-medium transition-all ${
                    slot.isBooked
                      ? 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed'
                      : selectedSlot?.slotId === slot.slotId
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-blue-300 text-gray-700'
                  }`}
                >
                  {slot.startTime}
                  {slot.isBooked && <span className="block text-xs text-gray-300">Booked</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Confirmation Summary */}
        {selectedDate && selectedSlot && (
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-6">
            <h3 className="font-semibold text-blue-900 mb-3">Appointment Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-blue-700">Doctor</span><span className="font-medium text-blue-900">{doctor.displayName}</span></div>
              <div className="flex justify-between"><span className="text-blue-700">Date</span><span className="font-medium text-blue-900">{new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span></div>
              <div className="flex justify-between"><span className="text-blue-700">Time</span><span className="font-medium text-blue-900">{selectedSlot.startTime} – {selectedSlot.endTime}</span></div>
              <div className="flex justify-between"><span className="text-blue-700">Patient</span><span className="font-medium text-blue-900">{userProfile?.displayName}</span></div>
            </div>
          </div>
        )}

        <Button
          onClick={handleBook}
          disabled={!selectedDate || !selectedSlot}
          loading={loading}
          fullWidth
          size="lg"
        >
          Confirm Appointment
        </Button>
      </div>
    </div>
  );
}

export default BookingPage;
