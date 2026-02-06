import React, { createContext, useContext, useState, useEffect } from "react";

const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  // Load from local storage or start empty
  const [notifications, setNotifications] = useState(() => {
     const saved = localStorage.getItem("app_notifications");
     return saved ? JSON.parse(saved) : [];
  });

  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
     localStorage.setItem("app_notifications", JSON.stringify(notifications));
     // Count unread
     setUnreadCount(notifications.filter(n => !n.read).length);
  }, [notifications]);

  // --- 1. ADD NOTIFICATION ---
  const addNotification = (message, type = 'info', targetRole = 'all') => {
    const newNote = {
      id: Date.now(),
      message,
      type, // 'success', 'info', 'warning'
      targetRole, // 'student', 'instructor', 'all'
      date: new Date().toLocaleString(),
      read: false
    };
    setNotifications(prev => [newNote, ...prev]);
  };

  // --- 2. MARK AS READ ---
  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
       n.id === id ? { ...n, read: true } : n
    ));
  };

  // --- 3. CLEAR ALL ---
  const clearNotifications = () => {
     setNotifications([]);
  };

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markAsRead, clearNotifications }}>
      {children}
    </NotificationContext.Provider>
  );
};