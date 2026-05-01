import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext.jsx';

/**
 * Custom hook to consume AuthContext.
 * Must be used within an AuthProvider.
 *
 * @returns {{ currentUser: import('firebase/auth').User | null, userProfile: object | null, authLoading: boolean }}
 */
function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default useAuth;
