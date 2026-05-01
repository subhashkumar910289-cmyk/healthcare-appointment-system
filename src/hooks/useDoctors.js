import { useState } from 'react';

/**
 * Hook for real-time approved doctor list with filter functions
 * Placeholder — full implementation in Task 9
 * @returns {{ doctors: Array, loading: boolean, error: Error|null, filterBySpecialty, filterByDate }}
 */
function useDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Filter doctors by specialty (pure function)
   * @param {Array} doctorList
   * @param {string} specialty
   * @returns {Array}
   */
  const filterBySpecialty = (doctorList, specialty) => {
    if (!specialty) return doctorList;
    return doctorList.filter((d) => d.specialty === specialty);
  };

  /**
   * Filter doctors by availability on a given date (pure function)
   * @param {Array} doctorList
   * @param {string} date - YYYY-MM-DD
   * @returns {Array}
   */
  const filterByDate = (doctorList, date) => {
    if (!date) return doctorList;
    return doctorList.filter((d) => {
      const slots = d.availability?.[date] || [];
      return slots.some((slot) => !slot.isBooked);
    });
  };

  // Full Firestore subscription in Task 9

  return { doctors, loading, error, filterBySpecialty, filterByDate };
}

export default useDoctors;
