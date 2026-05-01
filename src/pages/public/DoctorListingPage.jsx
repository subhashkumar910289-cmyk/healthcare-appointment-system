import React, { useState, useMemo } from 'react';
import DoctorCard from '../../components/doctors/DoctorCard.jsx';
import { MOCK_DOCTORS, SPECIALTIES } from '../../data/mockData.js';

function DoctorListingPage() {
  const [specialty, setSpecialty] = useState('');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return MOCK_DOCTORS.filter(doc => {
      const matchSpecialty = !specialty || doc.specialty === specialty;
      const matchSearch = !search || doc.displayName.toLowerCase().includes(search.toLowerCase()) || doc.specialty.toLowerCase().includes(search.toLowerCase());
      return matchSpecialty && matchSearch;
    });
  }, [specialty, search]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Find Your Doctor</h1>
          <p className="text-blue-100 text-lg">Browse our network of verified healthcare professionals</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by name or specialty..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
              />
            </div>
            <select
              value={specialty}
              onChange={e => setSpecialty(e.target.value)}
              className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white min-h-[44px] min-w-[180px]"
            >
              <option value="">All Specialties</option>
              {SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {(specialty || search) && (
              <button
                onClick={() => { setSpecialty(''); setSearch(''); }}
                className="px-4 py-2.5 text-sm text-gray-500 hover:text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors min-h-[44px]"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-900">{filtered.length}</span> doctor{filtered.length !== 1 ? 's' : ''}
            {specialty && <span> in <span className="text-blue-600 font-medium">{specialty}</span></span>}
          </p>
        </div>

        {/* Doctor Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No doctors found matching your criteria.</h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters or search term.</p>
            <button onClick={() => { setSpecialty(''); setSearch(''); }} className="text-blue-600 font-medium hover:text-blue-700">
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DoctorListingPage;
