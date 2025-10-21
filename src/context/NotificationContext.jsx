import React, { createContext, useContext, useState } from 'react'

const NotificationContext = createContext()

export const NotificationProvider = ({ children }) => {
  const [showNotificationsPage, setshowNotificationsPage] = useState(false)
  const [showCardNotifications, setShowCardNotifications] = useState(false)

  const openNotificationsPage = () => {
    setshowNotificationsPage(true)
  }
  const closeNotificationsPage = () => {
    setshowNotificationsPage(false)
  }

  const closeCardNotifications = () => {
    setShowCardNotifications(false)
  }

  const toggleCardNotifications = () => {
    setShowCardNotifications((prev) => !prev)
  }

  return (
    <NotificationContext.Provider
      value={{
        showNotificationsPage,
        closeNotificationsPage,
        openNotificationsPage,
        showCardNotifications,
        closeCardNotifications,
        toggleCardNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => useContext(NotificationContext)
