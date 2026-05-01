import { useState } from 'react';

/**
 * Hook for real-time appointment data for the current user
 * Placeholder — full implementation in Task 9
 * @returns {{ upcoming: Array, past: Array, loading: boolean, error: Error|null }}
 */
function useAppointments() {
  const [upcoming, setUpcoming] = useState([]);
  const [past, setPast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Full implementation in Task 9

  return { upcoming, past, loading, error };
}

export default useAppointments;
