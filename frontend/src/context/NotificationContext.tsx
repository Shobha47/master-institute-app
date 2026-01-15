import React, { createContext, useContext, useState, useEffect } from 'react';
import { socket } from '@/app/utils/socket';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

// Extend dayjs with the relativeTime plugin
dayjs.extend(relativeTime);

interface Notification {
  id: string;
  notificationMessage: string;
  createdAt: string;
  // add fields as needed
}

// Define the type of data you want to share
interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAllRead: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
  socket.connect();

  const handleNotification = (data: any) => {
      const newNotification = {
        id: crypto.randomUUID(), // generate ID on the fly
        notificationMessage: data.notificationMessage || data.message,
        createdAt: data.createdAt,
      };

      setNotifications((prev) => [newNotification, ...prev]);
      setUnreadCount((count) => count + 1);
      console.log("Get Notification from SocketIo", data);
    };

    socket.on('followup-notification', handleNotification);
    socket.on('new-followup-notification', handleNotification);
    socket.on('payments-notification', handleNotification);
    socket.on('new-payment-notification', handleNotification);

    return () => {
      socket.off('followup-notification', handleNotification);
      socket.off('new-followup-notification', handleNotification);
      socket.off('payments-notification', handleNotification);
      socket.off('new-payment-notification', handleNotification);
      socket.disconnect();
    };
  }, []);

  // useEffect(() => {
  //   socket.connect();

  //   socket.on('followup-notification', (data) => {
  //     setNotifications((prev) => [data, ...prev]);
  //     setUnreadCount((count) => count + 1);
  //     console.log("Get Notification from SocketIo", data, notifications);
  //   });

  // socket.on('payment-notification', (data) => {
  //   setNotifications((prev) => [data, ...prev]);
  //   setUnreadCount((count) => count + 1);
  //   console.log("Get Notification from SocketIo", data, notifications);
  // });

  //   return () => {
  //     socket.off('new-followup-notification');
      
  //     socket.disconnect();
  //   };
  // }, []);

  const markAllRead = () => {
    setUnreadCount(0);
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAllRead }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
