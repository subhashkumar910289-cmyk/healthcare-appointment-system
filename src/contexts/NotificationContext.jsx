import React, { createContext, useState } from 'react';

/**
 * NotificationContext — provides notifications, unread count, and markAsRead
 * Placeholder — full implementation in Task 22
 */
export const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const markAsRead = async (notificationId) => {
    // Full implementation in Task 22
  };

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
}
