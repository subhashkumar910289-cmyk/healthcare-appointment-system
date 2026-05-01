import { useContext } from 'react';
import { NotificationContext } from '../contexts/NotificationContext.jsx';

/**
 * Custom hook to consume NotificationContext
 * @returns {{ notifications, unreadCount, markAsRead }}
 */
function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

export default useNotifications;
