import { useState, useEffect } from 'react';

/**
 * Generic real-time Firestore collection listener
 * Placeholder — full implementation in Task 9
 * @param {string} collectionPath
 * @param {Array} constraints
 * @returns {{ data: Array, loading: boolean, error: Error|null }}
 */
function useFirestore(collectionPath, constraints = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Full implementation in Task 9

  return { data, loading, error };
}

export default useFirestore;
