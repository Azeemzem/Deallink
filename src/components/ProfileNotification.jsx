import * as LucideIcons from 'lucide-react'
const Bell = LucideIcons.Bell
const UserCircle = LucideIcons.UserCircle
import React from 'react'
import { useTranslation } from 'react-i18next'
import { useNotification } from '../context/NotificationContext'
import UseDynamicNamespace from './UseDynamicNamespace'
import NotificationCard from './settingsTab/NotificationCard'
import userIcon from '../assets/images/userIcon.png'
import { UseGetLoggedinUserData } from '@/hooks/react-query/UseGetLoggedinUserData'
import { useNavigate } from 'react-router-dom'

const ProfileNotification = () => {
  const ns = UseDynamicNamespace()
  const { t } = useTranslation([ns, 'static'])
  const imageUrl = import.meta.env.VITE_API_STORAGE_URL
  const { data: SingleUser } = UseGetLoggedinUserData()
  const SingleUserData = SingleUser?.payload || null
  const user_role_id = SingleUserData?.role_id
  const userImg = SingleUserData?.image
  const displayUserImg = imageUrl + userImg
  const navigate = useNavigate()
  // console.log('SingleUserData: ', SingleUserData)
  // const displayUserImg = userImg ? imageUrl + userImg : null;
  const { toggleCardNotifications, showCardNotifications } = useNotification()

  const handleNavigation = () => {
    if (user_role_id === 1) {
      navigate('/admin/settings')
    } else if (user_role_id === 2) {
      navigate('/user/settings')
    }
  }

  return (
    <>
      <div className='mt-6 md:mt-0 flex justify-between relative shadow-md bg-white px-[20px] py-[15px]  rounded-xl items-center mb-[20px]'>
        <div>
          <h1 className='text-lg Helviticaneue'>{t('Hey! Arlene McCoy')}</h1>
          <p className='text-gray-500 poppins_normal_bold'>
            {t('Here’s an overview of platform activity.')}
          </p>
        </div>
        <div className='flex items-center space-x-4'>
          {/* <Bell
            onClick={toggleCardNotifications}
            className=' cursor-pointer text-gray-500'
          /> */}
          {/* <UserCircle className='text-green-600 w-8 h-8' /> */}
          <img
            onClick={handleNavigation}
            src={userImg ? displayUserImg : userIcon}
            alt='image'
            className='cursor-pointer w-8 h-8 rounded-full'
          />
        </div>
        {showCardNotifications && <NotificationCard />}
      </div>
    </>
  )
}

export default ProfileNotification
