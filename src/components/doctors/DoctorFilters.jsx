import React from 'react';

/**
 * Doctor filter controls (specialty and date)
 * Placeholder — full implementation in Task 15
 */
function DoctorFilters({ specialties = [], onSpecialtyChange, onDateChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="flex-1">
        <label htmlFor="specialty-filter" className="block text-sm font-medium text-gray-700 mb-1">
          Specialty
        </label>
        <select
          id="specialty-filter"
          onChange={(e) => onSpecialtyChange && onSpecialtyChange(e.target.value)}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
        >
          <option value="">All Specialties</option>
          {specialties.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="flex-1">
        <label htmlFor="date-filter" className="block text-sm font-medium text-gray-700 mb-1">
          Available Date
        </label>
        <input
          id="date-filter"
          type="date"
          onChange={(e) => onDateChange && onDateChange(e.target.value)}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
        />
      </div>
    </div>
  );
}

export default DoctorFilters;
