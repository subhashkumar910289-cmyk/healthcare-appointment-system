import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import Avatar from '../common/Avatar.jsx';
import Button from '../common/Button.jsx';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <svg key={star} className={`h-4 w-4 ${star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-sm font-medium text-gray-700 ml-1">{rating}</span>
    </div>
  );
}

function DoctorCard({ doctor }) {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();

  const handleBook = () => {
    if (!currentUser) {
      navigate('/register');
    } else if (userProfile?.role === 'patient') {
      navigate(`/book/${doctor.id}`);
    } else {
      navigate('/register');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 flex flex-col items-center">
        <Avatar src={doctor.photoURL} name={doctor.displayName} size="xl" className="ring-4 ring-white shadow-md" />
        <h3 className="mt-3 text-lg font-semibold text-gray-900 text-center">{doctor.displayName}</h3>
        <span className="mt-1 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
          {doctor.specialty}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <StarRating rating={doctor.rating} />
          <span className="text-xs text-gray-500">{doctor.totalRatings} reviews</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-3">
          <svg className="h-4 w-4 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span>{doctor.yearsOfExperience} years experience</span>
        </div>
        <p className="text-xs text-gray-500 mb-4 line-clamp-2">{doctor.bio}</p>
        <Button onClick={handleBook} fullWidth size="md">
          Book Appointment
        </Button>
      </div>
    </div>
  );
}

export default DoctorCard;
