import * as LucideIcons from 'lucide-react'
const ArrowLeft = LucideIcons.ArrowLeft
const BadgePercent = LucideIcons.BadgePercent
const CreditCard = LucideIcons.CreditCard
const Layers = LucideIcons.Layers
const LayoutDashboard = LucideIcons.LayoutDashboard
const LogOut = LucideIcons.LogOut
const Settings = LucideIcons.Settings

const Shield = LucideIcons.Shield
const Ticket = LucideIcons.Ticket
const User = LucideIcons.User
import React, { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AppIcon from '@/assets/images/app_icon.png'
import dealLinkArbicName from '@/assets/svgs/dealLinkArbicName.svg'
import dealLinkEnglishName from '@/assets/svgs/dealLinkEnglishName.svg'
import { useSidebar } from './SidebarContext'
import i18n from '../utils/i18n'
import { useTranslation } from 'react-i18next'
import { useUserStore } from '@/store/useUserStore'
import toast from 'react-hot-toast'
import { useNotification } from '@/context/NotificationContext'

const Sidebar = ({ role }) => {
  const { closeNotificationsPage } = useNotification()
  const { openSidebar, setOpenSidebar } = useSidebar()
  const navigate = useNavigate()
  const { user, logout } = useUserStore()
  const location = useLocation()
  const currentLang = i18n.language
  const { t } = useTranslation()

  const isMobile = () => window.innerWidth < 768

  useEffect(() => {
    const handleResize = () => {
      if (isMobile()) setOpenSidebar(false)
      else setOpenSidebar(true)
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (isMobile()) setOpenSidebar(false)
  }, [location.pathname])

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    toast.success(t('Logged out successfully'))
    navigate('/login', { replace: true })
  }

  // console.log('Role id: ', user?.role_id)
  return (
    <>
      {/* Hamburger Menu for Mobile */}
      <button
        className={`md:hidden z-50 fixed top-4 ${currentLang === 'ar' ? 'right-4' : 'left-4'
          }  p-2 bg-green-900 text-white rounded shadow`}
        onClick={() => setOpenSidebar(true)}
      >
        <LucideIcons.Menu size={24} />
      </button>

      {/* Background Overlay on Mobile */}
      {openSidebar && isMobile() && (
        <div
          className='fixed inset-0 bg-black opacity-40 z-40'
          onClick={() => setOpenSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`${openSidebar ? 'block' : 'hidden md:flex'
          } fixed md:relative top-0 ${currentLang === 'ar' ? 'right-0' : 'left-0'
          } z-50 flex-col ${openSidebar ? 'w-[266px]' : 'w-[80px]'
          } p-4 h-screen bg-white shadow-md transition-all duration-300`}
      >
        {/* Collapse Button */}
        <button
          className={` md:block absolute top-[50px] ${currentLang === 'ar'
            ? openSidebar
              ? 'right-[240px]'
              : 'right-[60px]'
            : '-right-3'
            } z-10 p-2 cursor-pointer border-2 border-orange-500 bg-[#f6f5f5] rounded-full transition-transform duration-300 ${(currentLang === 'ar' && openSidebar) ||
              (currentLang !== 'ar' && !openSidebar)
              ? 'rotate-180'
              : ''
            }`}
          onClick={() => setOpenSidebar(!openSidebar)}
        >
          <ArrowLeft className='w-5 h-5 text-[#FE7D13]' />
        </button>

        {/* Logo */}
        <Link
          to={user?.role_id === 1 ? '/admin' : '/user'}
          className='flex items-center gap-2 ml-3 text-[#FE7D13] text-[22px] font-bold'
        >
          <img src={AppIcon} className='w-[38px]' alt='AppIcon' />
          {openSidebar && (
            <img
              src={
                currentLang === 'ar' ? dealLinkArbicName : dealLinkEnglishName
              }
              alt='Deal Link'
            />
          )}
        </Link>

        {/* Menu Items */}
        <ul className='flex flex-col space-y-2 mt-10'>
          <li>
            <Link
              to={`/${role}`}
              className={`flex p-3 rounded-[10px] items-center gap-2 transition ${isActive(`/${role}`)
                ? 'bg-[#17642f] text-white  font-bold'
                : 'text-gray-700 hover:bg-[#17642f] hover:text-white'
                }`}
            >
              <LayoutDashboard className='w-7 h-5' />
              {openSidebar && (
                <span className='text-[16px]'>
                  {t(`Dashboard`, { ns: 'static' })}
                </span>
              )}
            </Link>
          </li>

          {/* Admin Routes */}
          {role === 'admin' && (
            <>
              <li>
                <Link
                  to={`/${role}/offerPage`}
                  className={`p-3 rounded-[10px] flex items-center gap-2 transition ${isActive(`/${role}/offerPage`) ||
                    isActive(`/${role}/offerPage/createnewOffer`)
                    ? 'bg-[#17642f] text-white font-bold'
                    : 'text-gray-700 hover:bg-[#17642f] hover:text-white'
                    }`}
                >
                  <BadgePercent className='w-7 h-5' />
                  {openSidebar && (
                    <span className='text-[16px]'>
                      {t(`Offers`, { ns: 'static' })}
                    </span>
                  )}
                </Link>
              </li>
              <li>
                <Link
                  to={`/${role}/adminCategory`}
                  className={`p-3 rounded-[10px] flex items-center gap-2 transition ${isActive(`/${role}/adminCategory`) ||
                    isActive(`/${role}/adminCategory/createNewCategory`)
                    ? 'bg-[#17642f] text-white font-bold'
                    : 'text-gray-700 hover:bg-[#17642f] hover:text-white'
                    }`}
                >
                  <Layers className='w-7 h-5' />
                  {openSidebar && (
                    <span className='text-[16px]'>
                      {t(`Category`, { ns: 'static' })}
                    </span>
                  )}
                </Link>
              </li>
              <li>
                <Link
                  to={`/${role}/users`}
                  className={`p-3 rounded-[10px] flex items-center gap-2 transition ${isActive(`/${role}/users`)
                    ? 'bg-[#17642f] text-white font-bold'
                    : 'text-gray-700 hover:bg-[#17642f] hover:text-white'
                    }`}
                >
                  <User className='w-7 h-5' />
                  {openSidebar && (
                    <span className='text-[16px]'>
                      {t(`Users`, { ns: 'static' })}
                    </span>
                  )}
                </Link>
              </li>
            </>
          )}

          {/* User Routes */}
          {role === 'user' && (
            <li>
              <Link
                to={`/${role}/userOfferPage`}
                className={`p-3 rounded-[10px] flex items-center gap-2 transition ${isActive(`/${role}/userOfferPage`) ||
                  isActive(`/${role}/userOfferPage/createnewOffer`)
                  ? 'bg-[#17642f] text-white font-bold'
                  : 'text-gray-700 hover:bg-[#17642f] hover:text-white'
                  }`}
              >
                <BadgePercent className='w-7 h-5' />
                {openSidebar && (
                  <span className='text-[16px]'>
                    {t(`My Offers`, { ns: 'static' })}
                  </span>
                )}
              </Link>
            </li>
          )}

          {/* Common Links */}
          <li>
            <Link
              to={`/${role}/Coupons`}
              className={`p-3 rounded-[10px] flex items-center gap-2 transition ${isActive(`/${role}/Coupons`)
                ? 'bg-[#17642f] text-white font-bold'
                : 'text-gray-700 hover:bg-[#17642f] hover:text-white'
                }`}
            >
              <Ticket className='w-7 h-5' />
              {openSidebar && (
                <span className='text-[16px]'>
                  {t(`Coupons`, { ns: 'static' })}
                </span>
              )}
            </Link>
          </li>
          <li>
            <Link
              to={`/${role}/payments`}
              className={`p-3 rounded-[10px] flex items-center gap-2 transition ${isActive(`/${role}/payments`)
                ? 'bg-[#17642f] text-white font-bold'
                : 'text-gray-700 hover:bg-[#17642f] hover:text-white'
                }`}
            >
              <CreditCard className='w-7 h-5' />
              {openSidebar && (
                <span className='text-[16px]'>
                  {t(`Payments`, { ns: 'static' })}
                </span>
              )}
            </Link>
          </li>
          <li onClick={closeNotificationsPage}>
            <Link
              to={`/${role}/settings`}
              className={`p-3 rounded-[10px] flex items-center gap-2 transition ${isActive(`/${role}/settings`)
                ? 'bg-[#17642f] text-white font-bold'
                : 'text-gray-700 hover:bg-[#17642f] hover:text-white'
                }`}
            >
              <Settings className='w-7 h-5' />
              {openSidebar && (
                <span className='text-[16px]'>
                  {t(`Settings`, { ns: 'static' })}
                </span>
              )}
            </Link>
          </li>
          {/* <li>
            <Link
              to={`/${role}/privacy-policy`}
              className={`p-3 rounded-[10px] flex items-center gap-2 transition ${
                isActive(`/${role}/privacy-policy`)
                  ? 'bg-[#17642f] text-white font-bold'
                  : 'text-gray-700 hover:bg-[#17642f] hover:text-white'
              }`}
            >
              <Shield className='w-7 h-5' />
              {openSidebar && (
                <span className='text-[16px]'>
                  {t(`Privacy Policy`, { ns: 'static' })}
                </span>
              )}
            </Link>
          </li> */}
        </ul>
        <div
          className={`absolute bottom-4 ${openSidebar ? 'w-[89%]' : 'w-[62%]'}`}
          onClick={handleLogout}
        >
          <Link
            className={`p-3 bg-[#A600001A] text-[#A60000] w-full rounded-[10px] flex items-center gap-2 transition ${isActive(`/${role}/users`)
              ? 'bg-[#A600001A] text-[#A60000]'
              : 'hover:bg-[#A60000] hover:text-white'
              }`}
          >
            {currentLang === 'ar' ? (
              <LogOut className='w-7 h-5 rotate-180' />
            ) : (
              <LogOut className='w-7 h-5' />
            )}

            {openSidebar && (
              <span className='text-[16px]'>
                {t(`Logout`, { ns: 'static' })}
              </span>
            )}
          </Link>
        </div>
      </div>
    </>
  )
}

export default Sidebar
