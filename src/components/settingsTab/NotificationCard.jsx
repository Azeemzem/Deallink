import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotification } from '@/context/NotificationContext'
const notifications = [
  {
    id: 1,
    name: 'Drew Cano',
    email: 'drew.cano@gmail.com',
    time: '3 hours ago',
    message: 'signed up.',
    avatar: 'https://i.pravatar.cc/40?img=1',
    unread: true,
    status: 'following',
  },
  {
    id: 2,
    name: 'Zahir Mays',
    email: 'zahir.mays@gmail.com',
    time: '4 hours ago',
    message: 'Subscription upgraded for user zahir.mays@gmail.com',
    avatar: 'https://i.pravatar.cc/40?img=2',
    unread: true,
    status: 'following',
  },
  {
    id: 3,
    name: 'Rene Wells',
    email: 'rene.wells@gmail.com',
    time: '6 hours ago',
    message: 'Payment succeeded for user rene.wells@gmail.com',
    avatar: 'https://i.pravatar.cc/40?img=3',
    unread: true,
    status: 'following',
  },
  {
    id: 4,
    name: 'Joshua Wilson',
    email: 'joshua.wilson@gmail.com',
    time: '4 hours ago',
    message: 'Subscription upgraded for user joshua.wilson@gmail.com',
    avatar: 'https://i.pravatar.cc/40?img=4',
    unread: false,
    status: 'archive',
  },
  {
    id: 5,
    name: 'Loki Bright',
    email: 'zahir.mays@gmail.com',
    time: '5 hours ago',
    message: 'zahir.mays@gmail.com updated profile information.',
    avatar: 'https://i.pravatar.cc/40?img=5',
    unread: false,
    status: 'following',
  },
  {
    id: 6,
    name: 'Rene Wells',
    email: 'rene.wells@gmail.com',
    time: '6 hours ago',
    message: 'Payment succeeded for user rene.wells@gmail.com',
    avatar: 'https://i.pravatar.cc/40?img=3',
    unread: true,
    status: 'following',
  },
]

const NotificationCard = () => {
  const { openNotificationsPage, closeCardNotifications } = useNotification()

  const [langCode, setLangCode] = useState('')

  useEffect(() => {
    const langCode = localStorage.getItem('langCode')
    setLangCode(langCode)
  }, [])

  const navigate = useNavigate()
  const cardRef = useRef(null)

  const handleClickOutside = (event) => {
    if (cardRef.current && !cardRef.current.contains(event.target)) {
      closeCardNotifications()
    }
  }

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const gotoSettingsPage = () => {
    navigate('/admin/settings')
  }

  return (
    <div
      dir='ltr'
      ref={cardRef}
      className={`absolute top-8 ${
        langCode === 'ar' ? 'left-25' : 'right-25'
      }  z-50 bg-white rounded-lg shadow-md overflow-hidden border`}
    >
      <div className='divide-y'>
        {notifications.map((n) => (
          <div key={n.id} className='flex items-start p-2 gap-2'>
            <img
              src={n.avatar}
              alt={n.name}
              className='w-10 h-10 rounded-full object-cover'
            />
            <div className='flex-1'>
              <div className='flex justify-between'>
                <span className='font-medium text-gray-800'>{n.name}</span>
                <span className='text-sm text-gray-500'>{n.time}</span>
              </div>
              <p className='text-sm text-gray-600'>{n.message}</p>
            </div>
            {n.unread && (
              <span className='mt-1 w-2 h-2 bg-orange-500 rounded-full'></span>
            )}
          </div>
        ))}
      </div>
      <div
        onClick={() => {
          openNotificationsPage()
          closeCardNotifications()
          gotoSettingsPage()
        }}
        className='text-center bg-green-100 hover:bg-green-200 text-green-800 font-medium py-2 cursor-pointer'
      >
        See All Notification
      </div>
    </div>
  )
}

export default NotificationCard
