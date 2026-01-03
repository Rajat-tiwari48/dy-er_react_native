import React, { createContext, useState, ReactNode } from 'react';

interface NotificationContextProps {
  notificationVisible: boolean;
  notificationMessage: string;
  showNotification: (message: string) => void;
  hideNotification: () => void;
}

const defaultValue: NotificationContextProps = {
  notificationVisible: false,
  notificationMessage: '',
  showNotification: () => {},
  hideNotification: () => {}
};

export const NotificationContext = createContext<NotificationContextProps>(defaultValue);

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notificationVisible, setNotificationVisible] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  const showNotification = (message: string) => {
    setNotificationMessage(message);
    setNotificationVisible(true);
  };

  const hideNotification = () => {
    setNotificationVisible(false);
  };

  return (
    <NotificationContext.Provider value={{ notificationVisible, notificationMessage, showNotification, hideNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};
