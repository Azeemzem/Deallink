import React, { lazy, Suspense, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import i18n from '@/utils/i18n'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
const ChartComponent = lazy(() => import('@/components/RedemptionChart'))
import ProfileNotification from '@/components/ProfileNotification'
import ReusableTable from '@//components/ReusableTable'
import recentActivityJson from '@/data/recentActivity.json'
import offersNeedingReviewData from '@/data/offersNeedingReview.json'
import activeUsersImg from '@/assets/images/activeUsers.png'
import totalUsersImg from '@/assets/images/totalUsers.png'
import monthRevenueImg from '@/assets/images/monthRevenue.png'
import totalRedemptionsImg from '@/assets/images/totalRedemptions.png'
import * as LucideIcons from 'lucide-react'
const TrendingUp = LucideIcons.TrendingUp

// import '../../App.css'
import '@/App.css'
import UseDynamicNamespace from '@/components/UseDynamicNamespace'
// import AdminOfferPage from './AdminOfferPage'
// import AdminMainOfferTableNeedsReview from './AdminMainOfferTableNeedsReview'
import { UseGetDashboardsStatics } from '@/hooks/react-query/UseGetAllAdminStatics'
import AdminOfferPage from './AdminOfferPage'

const statusColors = {
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
  Pending: 'bg-yellow-100 text-yellow-700',
}

const images = [
  activeUsersImg,
  totalUsersImg,
  monthRevenueImg,
  totalRedemptionsImg,
]

const AdminDashboard = () => {
  const { data } = UseGetDashboardsStatics()
  const StateData = data?.payload
  // console.log('data: ', data)
  // console.log('StateData: ', StateData)
  const ns = UseDynamicNamespace() //  use the namespace from the URL
  const { t } = useTranslation([ns, 'static']) //  load both main + fallback
  const currentLang = i18n.language

  const [tableJson, setTableJson] = useState([])
  const [recentActivityData, setRecentActivityData] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [searchVal, setSearchVal] = useState('')
  const [debounceVal, setDebounceVal] = useState('')
  const [filteredItems, setFilteredItems] = useState([])

  const itemsPerPage = 10
  const start = (currentPage - 1) * itemsPerPage
  const totalPages = Math.ceil(tableJson.length / itemsPerPage)

  const headers = [
    { key: 'offerTitle', label: t('offerTitle') },
    { key: 'merchant', label: t('Merchant') },
    { key: 'category', label: t('Category') },
    { key: 'status', label: t('Status') },
  ]

  const summaryJson = [
    {
      id: 1,
      value: StateData?.totalUsers || 0,
      // value: 13 || '',
      changeDirection: 'up',
      description: 'Consumers + Merchants',
      icon: 'users',
    },
    {
      id: 2,
      value: StateData?.activeOffers || 0,
      // value: 3 || '',
      changeDirection: 'down',
      description: 'Currently live on the app',
      icon: 'tag',
    },
    {
      id: 3,
      value: 1687,
      changeDirection: 'up',
      description: 'Coupons used in-store',
      icon: 'ticket',
    },
    {
      id: 4,
      value: StateData?.currentMonthRevenue || 0,
      // value: 2100 || '',
      changeDirection: 'up',
      description: 'From Prepaid Redemptions',
      icon: 'dollar-sign',
    },
  ]
  // console.log('summaryJson: ', summaryJson)
  // const offers = StateData?.allOffers

  // const summaryJsonn = StateData?.map((a) => ({
  //   description: 'Consumers + Merchants',
  // }))

  useEffect(() => {
    setRecentActivityData(recentActivityJson)
    setTableJson(offersNeedingReviewData)
  }, [])

  useEffect(() => {
    const interval = setTimeout(() => {
      setDebounceVal(searchVal)
    }, 500)
    return () => clearTimeout(interval)
  }, [searchVal])

  useEffect(() => {
    const searchingItems = tableJson.filter((a) =>
      `${a.merchant} ${a.offerTitle}`
        .toLowerCase()
        .includes(debounceVal.toLowerCase())
    )
    setFilteredItems(searchingItems.slice(start, start + itemsPerPage))
  }, [debounceVal, tableJson, currentPage])

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }
  const titles = [
    t(`Total Users`),
    t(`Active Offers`),
    t(`Total Redemptions`),
    t(`Revenue This Month`),
  ]

  return (
    <div className='min-h-screen overflow-y-auto flex flex-col flex-1 py-[15px] bg-gray-50'>
      {/* Header */}
      <ProfileNotification />

      {/* Summary Cards */}
      <div className='my-5'>
        <h2 className=' kumbh_sans_SubTitels'>{t('Summary Overview')}</h2>
        <div className='flex flex-wrap gap-4'>
          {summaryJson.map((a, index) => (
            <div
              key={index}
              className='p-4 rounded-2xl bg-white flex-1 min-w-[200px]'
            >
              <img
                src={images[index]}
                alt={a.title}
                className='w-10 h-10 mb-2'
              />
              <h2 className='kumbh_sans_miniTitels18'>{titles[index]}</h2>
              <h1 className='kumbh_sans_SubTitels flex items-center gap-2'>
                {t(`${a.value}`)}
              </h1>
              <p className='kumbh_sans_normal_bold'>{t(`${a.description}`)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chart */}
      <Suspense fallback={<div>Loading Chart...</div>}>
        <ChartComponent />
      </Suspense>
      {/* Offers Table  */}
      <AdminOfferPage />
      {/* <AdminMainOfferTableNeedsReview gettingOffers={offers} /> */}
    </div>
  )
}

export default AdminDashboard
