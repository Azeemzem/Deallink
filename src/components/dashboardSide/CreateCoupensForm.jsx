import React, { forwardRef, useState } from 'react'
import arrowleft from '@/assets/images/arrow_left.png'
import { useTranslation } from 'react-i18next'
import DatePicker from 'react-datepicker'
import calendarIcon from '@/assets/svgs/calendar-2.svg'
import fileIcon from '@/assets/svgs/file-upload.svg'
import { useForm } from 'react-hook-form'
import { MdDelete } from 'react-icons/md'
import dayjs from 'dayjs'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createUserOffer } from '@/api/services/OfferServices'
import toast from 'react-hot-toast'
import { QUERYKEYS } from '@/config/Query'
import { useNavigate } from 'react-router-dom'
import { UseGetAllCategories } from '@/hooks/react-query/useGetAllCategories'
import { useGetAllOffers } from '@/hooks/react-query/UseGetAllOffers'
import { useGetAllUsers } from '@/hooks/react-query/UseGetAllUsers'
import { createNewCoupon } from '@/api/services/CouponsServices'
import i18n from '@/utils/i18n'
import { UseGetLoggedinUserData } from '@/hooks/react-query/UseGetLoggedinUserData'

const CustomInput = forwardRef(({ value, onClick, placeholder }, ref) => (
  <div className='relative w-full'>
    <button
      type='button'
      onClick={onClick}
      ref={ref}
      className='w-full text-left border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 pr-12'
    >
      <span className='text-gray-500'>{value || placeholder}</span>
    </button>
    <img
      src={calendarIcon}
      alt='Calendar'
      className='w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none'
    />
  </div>
))

const CreateCoupensForm = () => {
  const { t } = useTranslation()
  const [expiryDate, setExpiryDate] = useState(null)
  const [selectedOfferId, setSelectedOfferId] = useState(null)
  const [selectedUserId, setSelectedUserId] = useState(null)
  const [discountType, setDiscountType] = useState('')
  const [discountStatus, setDiscountStatus] = useState('')
  const [formError, setFormError] = useState({})
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { data: SingleUser } = UseGetLoggedinUserData()
  const SingleUserData = SingleUser?.payload || null
  const user_role_id = SingleUserData?.role_id

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm()

  const currentlanguage = i18n.language === 'ar' ? 'ARABIC' : 'ENGLISH'

  const { data: offers } = useGetAllOffers({
    limit: 100,
    page: 1,
    language: currentlanguage,
  })

  const { data: users } = useGetAllUsers({
    limit: 100,
    page: 1,
  })
  // console.log('offers: ', offers)
  // console.log('users: ', users)

  const AllUsers = users?.payload.records
  const AllOffers = offers?.payload.records

  const handleOfferChange = (e) => {
    const id = parseInt(e.target.value)
    setSelectedOfferId(id)
  }
  const handleUserChange = (e) => {
    const id = parseInt(e.target.value)
    setSelectedUserId(id)
  }

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: createNewCoupon,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERYKEYS.COUPONS.LIST],
      })
      if (user_role_id === 1) {
        navigate('/admin/Coupons')
      } else {
        navigate('/user/Coupons')
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to create offer')
    },
  })

  const handleSubmitCoupon = async (data) => {
    let hasError = false
    const errors = {}

    if (!discountType) {
      errors.discountType = t('Please select a discount type', {
        ns: 'static',
      })
      hasError = true
    }

    if (!discountStatus || discountStatus === 'placeholder') {
      errors.discountStatus = t('Please select status', { ns: 'static' })
      hasError = true
    }

    if (!data.value) {
      errors.value = t('Please enter value', { ns: 'static' })
      hasError = true
    }

    if (!selectedOfferId || selectedOfferId === 'placeholder') {
      errors.selectedOfferId = t('Please select offer', { ns: 'static' })
      hasError = true
    }

    if (!selectedUserId || selectedUserId === 'placeholder') {
      errors.selectedUserId = t('Please select a user', { ns: 'static' })
      hasError = true
    }

    if (!expiryDate) {
      errors.expiryDate = t('Expiry Date is required*', { ns: 'static' })
      hasError = true
    }

    setFormError(errors)

    if (hasError) return // stop only if errors exist

    const formattedExpiryDate = dayjs(expiryDate).format('YYYY-MM-DD')
    const formData = new FormData()

    formData.append('assigned_offer', selectedOfferId)
    formData.append('assigned_user', selectedUserId)
    formData.append('code', data.code)
    formData.append('discount_type', discountType)
    formData.append('value', data.value)
    formData.append('usage_limit', data.usage_limit)
    formData.append('expiry_date', formattedExpiryDate)
    formData.append('language', currentlanguage)
    formData.append('status', discountStatus)

    await toast.promise(mutateAsync(formData), {
      loading: t('Creating coupon...', { ns: 'static' }),
      success: t('Coupen created successfully!', { ns: 'static' }),
      error: (err) =>
        err?.response?.data?.message ||
        t(isDraft ? 'Failed to save draft' : 'Failed to create coupen', {
          ns: 'static',
        }),
    })
  }

  return (
    <div className='min-h-screen overflow-y-auto flex flex-col flex-1 py-[15px]'>
      <button
        onClick={() => navigate(-1)}
        className={`text-orange-500 flex items-center gap-[5px]  text-left cursor-pointer`}
      >
        <img src={arrowleft} className='w-6 h-6' alt='back Arrow' />{' '}
        <span className='text-[#252525] font-bold md:text-[25px] text-[16px]'>
          {t('Create New Coupon')}{' '}
        </span>
      </button>

      <form
        onSubmit={handleSubmit((data) => handleSubmitCoupon(data))}
        className='rounded-2xl px-6 py-4 space-y-5 w-full'
      >
        <p className='text-[20px] font-bold text-[#252525]'>
          {t('User Details')}
        </p>
        <div className='space-y-4'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Offer Name')}
              </label>
              <div className='relative w-full' dir='ltr'>
                <select
                  onChange={handleOfferChange}
                  className='w-full border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 focus:outline-none appearance-none'
                  value={selectedOfferId || ''}
                >
                  <option value='' disabled>
                    {t('Select Offer')}
                  </option>

                  {AllOffers?.map((offer) => (
                    <option key={offer.id} value={offer.id}>
                      {t(offer?.title || 'Untitled')}
                    </option>
                  ))}
                </select>

                {/* Custom dropdown icon */}
                <div className='pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500'>
                  <svg
                    className='w-4 h-4'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                  >
                    <path d='M19 9l-7 7-7-7' />
                  </svg>
                </div>
              </div>
              {formError.selectedOfferId && (
                <p className='text-red-500 text-sm mt-1'>
                  {formError.selectedOfferId}
                </p>
              )}
            </div>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Assigned User')}
              </label>
              <div className='relative w-full' dir='ltr'>
                <select
                  onChange={handleUserChange}
                  className='w-full border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 focus:outline-none appearance-none'
                  value={selectedUserId || ''}
                >
                  <option value='' disabled>
                    {t('Select User')}
                  </option>

                  {AllUsers?.map((user) => (
                    <option key={user.id} value={user.id}>
                      {t(user?.name || 'Untitled')}
                    </option>
                  ))}
                </select>

                {/* Custom dropdown icon */}
                <div className='pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500'>
                  <svg
                    className='w-4 h-4'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                  >
                    <path d='M19 9l-7 7-7-7' />
                  </svg>
                </div>
              </div>
              {formError.selectedUserId && (
                <p className='text-red-500 text-sm mt-1'>
                  {formError.selectedUserId}
                </p>
              )}
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Code')}
              </label>
              <input
                type='text'
                min={0}
                placeholder={t('Enter Code')}
                {...register('code', { required: true })}
                className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
              />
              {errors.code && (
                <div className='text-red-500 text-sm'>
                  {t('Coupon code is required')}
                </div>
              )}
            </div>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Discount Type')}
              </label>
              <div className='relative w-full' dir='ltr'>
                <select
                  onChange={(e) => setDiscountType(e.target.value)}
                  className='w-full border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 focus:outline-none appearance-none'
                  value={discountType || ''}
                >
                  <option value='' disabled>
                    {t('Select discount type')}
                  </option>

                  <option value='PERCENTAGE'>{t('Percentage')}</option>
                  <option value='FIXED'>{t('Fixed')}</option>
                </select>

                {/* Custom dropdown icon */}
                <div className='pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500'>
                  <svg
                    className='w-4 h-4'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                  >
                    <path d='M19 9l-7 7-7-7' />
                  </svg>
                </div>
              </div>
              {formError.discountType && (
                <p className='text-red-500 text-sm mt-1'>
                  {formError.discountType}
                </p>
              )}
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Value')}
              </label>
              <input
                type='number'
                min={0}
                placeholder={t('Enter Value')}
                {...register('value', { required: true })}
                className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
              />
              {errors.value && (
                <div className='text-red-500 text-sm'>
                  {t('Value is required')}
                </div>
              )}
            </div>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Usage Limit')}
              </label>
              <input
                type='number'
                min={0}
                placeholder={t('Enter usage limit')}
                {...register('usage_limit', { required: true })}
                className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
              />
              {errors.usage_limit && (
                <div className='text-red-500 text-sm'>
                  {t('Usage limit is required')}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
          <div>
            <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
              {t('Status')}
            </label>
            <div className='relative w-full' dir='ltr'>
              <select
                onChange={(e) => setDiscountStatus(e.target.value)}
                className='w-full border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 focus:outline-none appearance-none'
                value={discountStatus || ''}
              >
                <option value='' disabled>
                  {t('Select Status')}
                </option>

                <option value='ACTIVE'>{t('Active')}</option>
                <option value='USED'>{t('Used')}</option>
                <option value='EXPIRED'>{t('Expired')}</option>
              </select>

              {/* Custom dropdown icon */}
              <div className='pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500'>
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <path d='M19 9l-7 7-7-7' />
                </svg>
              </div>
            </div>
            {formError.discountStatus && (
              <p className='text-red-500 text-sm mt-1'>
                {formError.discountStatus}
              </p>
            )}
          </div>
          <div className='w-full'>
            <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
              {t('Expiry Date')}
            </label>
            <div className='w-full'>
              <DatePicker
                selected={expiryDate}
                onChange={(date) => setExpiryDate(date)}
                selectsStart
                expiryDate={expiryDate}
                placeholderText={t('Select expiry date')}
                dateFormat='dd MM yyyy'
                customInput={<CustomInput />}
                wrapperClassName='w-full'
              />
            </div>
            {formError.expiryDate && (
              <p className='text-red-500 text-sm mt-1'>
                {formError.expiryDate}
              </p>
            )}
          </div>
        </div>

        <div className='sm:col-span-2 col-span-1'>
          <button
            type='submit'
            className=' bg-orange-500 text-white py-[15px] rounded-full px-4 w-full hover:bg-orange-600 cursor-pointer'
          >
            {t('Publish Now')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateCoupensForm
