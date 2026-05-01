import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import DoctorCard from '../../components/doctors/DoctorCard.jsx';
import { MOCK_DOCTORS } from '../../data/mockData.js';

const SERVICES = [
  { icon: '❤️', title: 'Cardiology', desc: 'Expert heart care and cardiovascular disease management.' },
  { icon: '🧠', title: 'Neurology', desc: 'Comprehensive care for brain and nervous system disorders.' },
  { icon: '🦷', title: 'Dermatology', desc: 'Skin, hair, and nail treatments by certified specialists.' },
  { icon: '🦴', title: 'Orthopedics', desc: 'Bone, joint, and muscle care including surgery.' },
  { icon: '👶', title: 'Pediatrics', desc: 'Dedicated healthcare for infants, children, and teens.' },
  { icon: '🧬', title: 'Psychiatry', desc: 'Mental health support, therapy, and medication management.' },
];

const STATS = [
  { value: '500+', label: 'Expert Doctors' },
  { value: '50K+', label: 'Happy Patients' },
  { value: '20+', label: 'Specialties' },
  { value: '4.9★', label: 'Average Rating' },
];

function LandingPage() {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    if (!currentUser) navigate('/register');
    else if (userProfile?.role === 'patient') navigate('/doctors');
    else navigate('/doctors');
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 h-64 w-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-blue-300 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm mb-6">
                <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                Trusted by 50,000+ patients
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Your Health,<br />
                <span className="text-blue-200">Our Priority</span>
              </h1>
              <p className="text-lg text-blue-100 mb-8 max-w-lg">
                Book appointments with top-rated doctors in minutes. Quality healthcare made simple, accessible, and affordable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleBookAppointment}
                  className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl text-base"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Book Appointment
                </button>
                <Link
                  to="/doctors"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-all text-base"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Find a Doctor
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8">
                  <div className="grid grid-cols-2 gap-4">
                    {STATS.map(stat => (
                      <div key={stat.label} className="bg-white/10 rounded-2xl p-4 text-center">
                        <p className="text-3xl font-bold text-white">{stat.value}</p>
                        <p className="text-sm text-blue-200 mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 bg-white/10 rounded-2xl p-4 flex items-center gap-3">
                    <div className="h-12 w-12 bg-green-400 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-white">Appointment Confirmed!</p>
                      <p className="text-sm text-blue-200">Dr. Sarah Johnson · Today 10:00 AM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map(stat => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-blue-600">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Our Medical Services</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">World-class healthcare across a wide range of specialties, delivered by experienced professionals.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(service => (
              <div key={service.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                <p className="text-sm text-gray-500">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Simple Process</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Find a Doctor', desc: 'Browse our network of verified specialists and filter by specialty or availability.', icon: '🔍' },
              { step: '02', title: 'Book Appointment', desc: 'Select your preferred date and time slot. Instant confirmation guaranteed.', icon: '📅' },
              { step: '03', title: 'Get Treated', desc: 'Visit your doctor at the scheduled time and receive quality healthcare.', icon: '✅' },
            ].map(item => (
              <div key={item.step} className="text-center relative">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-blue-50 text-3xl mb-4 mx-auto">{item.icon}</div>
                <div className="absolute top-4 right-0 hidden md:block text-6xl font-bold text-gray-50 select-none">{item.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Team</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Meet Our Doctors</h2>
            </div>
            <Link to="/doctors" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors">
              View All Doctors
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_DOCTORS.slice(0, 6).map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Take Control of Your Health?</h2>
          <p className="text-blue-100 text-lg mb-8">Join thousands of patients who trust HealthCare+ for their medical needs.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="inline-flex items-center justify-center bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-all shadow-lg text-base">
              Get Started Free
            </Link>
            <Link to="/doctors" className="inline-flex items-center justify-center border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-all text-base">
              Browse Doctors
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
