import React, { forwardRef, useState } from 'react'
import arrowleft from '@/assets/images/arrow_left.png'
import { useTranslation } from 'react-i18next'
import DatePicker from 'react-datepicker'
import calendarIcon from '@/assets/svgs/calendar-2.svg'
import fileIcon from '@/assets/svgs/file-upload.svg'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { MdDelete } from 'react-icons/md'
import dayjs from 'dayjs'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createUserOffer } from '@/api/services/OfferServices'
import toast from 'react-hot-toast'
import { QUERYKEYS } from '@/config/Query'
import { useNavigate } from 'react-router-dom'
import { UseGetAllCategories } from '@/hooks/react-query/useGetAllCategories'
import i18n from '@/utils/i18n'
import { Button } from '../ui/button'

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

const CreateOfferForm = () => {
  const { t } = useTranslation()

  const [selectedCategoryId, setSelectedCategoryId] = useState(null)
  const [selectedFeaturedValue, setSelectedFeaturedValue] = useState(false)
  const [redemptionType, setRedemptionType] = useState('')
  const [formError, setFormError] = useState({})
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    getValues,
    clearErrors,
    setError,
    // setValue,
    watch,
  } = useForm({
    defaultValues: {
      packages: [
        {
          title: '',
          originalPrice: '',
          discountedPrice: '',
          startDate: null,
          endDate: null,
          status: '',
          fullDescription: '',
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'packages',
  })

  const currentlanguage = i18n.language === 'ar' ? 'ARABIC' : 'ENGLISH'
  const { data: adminCategoryData } = UseGetAllCategories({
    limit: 1000,
    page: 1,
    language: currentlanguage,
  })
  // console.log('categories: ', adminCategoryData)
  const categoriesData = adminCategoryData?.payload?.records || []
  const [files, setFiles] = useState([]) // array of File objects
  const [previewImages, setPreviewImages] = useState([]) // array of base64 strings
  // console.log('files: ', files)

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files)

    // filter only image types
    const validFiles = selectedFiles.filter((f) => f.type.startsWith('image/'))

    if (validFiles.length > 0) {
      setFiles((prev) => {
        const newFiles = [...prev, ...validFiles]

        // clear error if we now have files
        if (newFiles.length > 0) {
          clearErrors('files')
        }

        return newFiles
      })

      validFiles.forEach((file) => {
        const reader = new FileReader()
        reader.onloadend = () => {
          setPreviewImages((prev) => [...prev, reader.result])
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const handleDeleteFile = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index)
    const updatedPreviews = previewImages.filter((_, i) => i !== index)

    setFiles(updatedFiles)
    setPreviewImages(updatedPreviews)

    if (updatedFiles.length === 0) {
      setError('files', {
        type: 'manual',
        message: t('File is required*', { ns: 'static' }),
      })
    } else {
      clearErrors('files')
    }
  }

  const handleChange = (e) => {
    const id = parseInt(e.target.value)
    setSelectedCategoryId(id)
  }
  const handleFeaturedValueChange = (e) => {
    const value = e.target.value === 'true'
    setSelectedFeaturedValue(value)
  }
  const handleRedemptionChange = (e) => {
    setRedemptionType(e.target.value)
    setFormError((prev) => ({ ...prev, redemptionType: '' }))
  }
  const { mutateAsync, isLoading } = useMutation({
    mutationFn: createUserOffer,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERYKEYS.OFFER.ALL_OFFERS],
      })
      navigate('/user/userOfferPage')
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to create offer')
    },
  })
  // console.log('files: ', files)
  const handleSubmitOffer = async (data, status = 'PENDING') => {
    clearErrors()
    let hasLocalError = false // track errors manually

    // ---- general validations ----
    if (files.length === 0) {
      setError('files', {
        type: 'manual',
        message: t('File is required*', { ns: 'static' }),
      })
      hasLocalError = true
    }

    if (!redemptionType) {
      setError('redemptionType', {
        type: 'manual',
        message: t('Please select a redemption type', { ns: 'static' }),
      })
      hasLocalError = true
    }

    if (!selectedCategoryId || selectedCategoryId === 'placeholder') {
      setError('selectedCategoryId', {
        type: 'manual',
        message: t('Please select a category', { ns: 'static' }),
      })
      hasLocalError = true
    }

    // ---- packages validation ----
    const formattedPackages = (data.packages || [])
      .filter(
        (pkg) =>
          pkg.title ||
          pkg.fullDescription ||
          pkg.originalPrice ||
          pkg.discountedPrice ||
          pkg.startDate ||
          pkg.endDate ||
          pkg.status
      )
      .map((pkg, i) => {
        if (
          pkg.startDate &&
          pkg.endDate &&
          new Date(pkg.endDate) < new Date(pkg.startDate)
        ) {
          setError(`packages.${i}.endDate`, {
            type: 'manual',
            message: t('End Date must be greater than Start Date', {
              ns: 'static',
            }),
          })
          hasLocalError = true
        }

        return {
          title: pkg.title || '',
          description: pkg.fullDescription || '',
          original_price: pkg.originalPrice ? Number(pkg.originalPrice) : 0,
          discounted_price: pkg.discountedPrice
            ? Number(pkg.discountedPrice)
            : 0,
          start_date: pkg.startDate
            ? dayjs(pkg.startDate).format('YYYY-MM-DD')
            : null,
          end_date: pkg.endDate
            ? dayjs(pkg.endDate).format('YYYY-MM-DD')
            : null,
          status: pkg.status || '',
        }
      })

    // ---- stop if errors exist ----
    if (hasLocalError) return

    const isDraft = status === 'DRAFT'
    const formData = new FormData()

    // ---- top-level fields ----
    formData.append('title', data.title)
    formData.append('category_id', selectedCategoryId)
    formData.append('short_desc', data.short_desc)
    formData.append('promo_text', data.promo_text)
    formData.append('offer_label', data.offer_label)
    // formData.append('full_desc', data.full_desc)
    formData.append(
      'redemptions_limit',
      String(Number(data.redemptions_limit || 0))
    )

    const lat = parseFloat(data.latitude)
    if (!Number.isNaN(lat))
      formData.append('latitude', String(Math.max(0, lat)))
    const lng = parseFloat(data.longitude)
    if (!Number.isNaN(lng))
      formData.append('longitude', String(Math.max(0, lng)))

    formData.append('sku', data.sku)
    formData.append('ratings_count', String(data.ratings_count || 0))
    formData.append('views', String(data.views || 0))
    formData.append('language', i18n.language === 'ar' ? 'ARABIC' : 'ENGLISH')
    formData.append('status', status)
    formData.append('rating', String(data.rating || 0))
    formData.append('is_featured', String(!!selectedFeaturedValue))
    formData.append('redemption_type', redemptionType)
    formData.append('admin_note', data.adminNote || '')

    // ---- packages ----
    if (formattedPackages.length > 0) {
      formattedPackages.forEach((pkg, index) => {
        Object.entries(pkg).forEach(([key, value]) => {
          if (value !== undefined) {
            formData.append(`packages[${index}][${key}]`, String(value))
          }
        })
      })
    }

    // ---- images ----
    files.forEach((file) => {
      formData.append('image_url', file)
    })

    // ---- submit ----
    await toast.promise(mutateAsync(formData), {
      loading: t(isDraft ? 'Saving draft...' : 'Creating offer...', {
        ns: 'static',
      }),
      success: t(
        isDraft ? 'Draft saved successfully' : 'Offer created successfully',
        { ns: 'static' }
      ),
      error: (err) =>
        err?.response?.data?.message ||
        t(isDraft ? 'Failed to save draft' : 'Failed to create offer', {
          ns: 'static',
        }),
    })
  }

  return (
    <div className='min-h-screen overflow-y-auto flex flex-col flex-1 py-[15px]'>
      <button
        onClick={() => navigate('/user/userOfferPage')}
        className={`text-orange-500 flex items-center gap-[5px]  text-left cursor-pointer`}
      >
        <img src={arrowleft} className='w-6 h-6' alt='back Arrow' />{' '}
        <span className='text-[#252525] font-bold md:text-[25px] text-[16px]'>
          {t('Create New Offer', { ns: 'static' })}{' '}
        </span>
      </button>

      <form
        onSubmit={handleSubmit((data) => handleSubmitOffer(data, 'PENDING'))}
        className='rounded-2xl px-6 py-4 space-y-5 w-full'
      >
        <p className='text-[20px] font-bold text-[#252525]'>
          {t('User Details', { ns: 'static' })}
        </p>
        <div className='space-y-4'>
          <div>
            <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
              {t('Offer Title', { ns: 'static' })}
            </label>
            <input
              type='text'
              placeholder={t('Enter offer title')}
              {...register('title', { required: true })}
              className='w-full border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 focus:outline-none'
            />
            {errors.title && (
              <div className='text-red-500 text-sm'>
                {t('Title is required', { ns: 'static' })}
              </div>
            )}
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Category', { ns: 'static' })}
              </label>
              <div className='relative w-full' dir='ltr'>
                <select
                  onChange={handleChange}
                  className='w-full border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 focus:outline-none appearance-none'
                  value={selectedCategoryId || ''}
                >
                  <option value='' disabled>
                    {t('Select Category')}
                  </option>

                  {categoriesData.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {t(cat.title)}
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
              {formError.selectedCategoryId && (
                <p className='text-red-500 text-sm mt-1'>
                  {formError.selectedCategoryId}
                </p>
              )}
            </div>

            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('SKU ID', { ns: 'static' })}
              </label>
              <input
                type='number'
                min={0}
                placeholder={t('Enter SKU ID', { ns: 'static' })}
                {...register('sku', { required: true })}
                className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
              />
              {errors.sku && (
                <div className='text-red-500 text-sm'>
                  {t('Sku is required', { ns: 'static' })}
                </div>
              )}
            </div>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Is Featured', { ns: 'static' })}
              </label>
              <div className='relative w-full' dir='ltr'>
                <select
                  onChange={handleFeaturedValueChange}
                  className='w-full border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 focus:outline-none appearance-none'
                  value={
                    selectedFeaturedValue !== null
                      ? String(selectedFeaturedValue)
                      : ''
                  }
                >
                  <option value='' disabled>
                    {t('Select featured value')}
                  </option>

                  <option value='true'>{t('YES')}</option>
                  <option value='false'>{t('NO')}</option>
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
            </div>
          </div>
          {/* <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Latitude', { ns: 'static' })}
              </label>
              <input
                type='number'
                min={0}
                step='any'
                placeholder={t('Enter Latitude', { ns: 'static' })}
                {...register('latitude')}
                className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
              />
            </div>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Longitude', { ns: 'static' })}
              </label>
              <input
                type='number'
                min={0}
                step='any'
                placeholder={t('Enter Longitude', { ns: 'static' })}
                {...register('longitude')}
                className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
              />
              
            </div>

            
          </div> */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Offer Label', { ns: 'static' })}
              </label>
              <input
                type='text'
                placeholder={t('Enter promo text', { ns: 'static' })}
                {...register('offer_label', {
                  required: t('Offer label is required', { ns: 'static' }),
                  maxLength: {
                    value: 30,
                    message: t('Offer label should not exceed 30 characters', {
                      ns: 'static',
                    }),
                  },
                })}
                className='w-full border bg-white border-[#2525251A] rounded-[52px] focus:outline-none px-4 py-3'
              />

              {/* Error message from RHF */}
              {errors.offer_label && (
                <div className='text-red-500 text-sm'>
                  {errors.offer_label.message}
                </div>
              )}

              {/* Live character counter + warning */}
              <p
                className={`text-sm mt-1 ${
                  (watch('offer_label')?.length || 0) > 30
                    ? 'text-red-500'
                    : 'text-gray-500'
                }`}
              >
                {watch('offer_label')?.length || 0} / 30
                {(watch('offer_label')?.length || 0) > 30 &&
                  ` – ${t('You have exceeded the 30-characters limit', {
                    ns: 'static',
                  })}`}
              </p>
            </div>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Promo text', { ns: 'static' })}
              </label>
              <input
                type='text'
                placeholder={t('Enter promo text', { ns: 'static' })}
                {...register('promo_text', {
                  required: t('Promo text is required', { ns: 'static' }),
                  maxLength: {
                    value: 50,
                    message: t(
                      'Promo content should not exceed 50 characters',
                      {
                        ns: 'static',
                      }
                    ),
                  },
                })}
                className='w-full border bg-white border-[#2525251A] rounded-[52px] focus:outline-none px-4 py-3'
              />

              {/* Error message from RHF */}
              {errors.promo_text && (
                <div className='text-red-500 text-sm'>
                  {errors.promo_text.message}
                </div>
              )}

              {/* Live character counter + warning */}
              <p
                className={`text-sm mt-1 ${
                  (watch('promo_text')?.length || 0) > 50
                    ? 'text-red-500'
                    : 'text-gray-500'
                }`}
              >
                {watch('promo_text')?.length || 0} / 50
                {(watch('promo_text')?.length || 0) > 50 &&
                  ` – ${t('You have exceeded the 50-characters limit', {
                    ns: 'static',
                  })}`}
              </p>
            </div>

            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Short Description', { ns: 'static' })}
              </label>
              <input
                type='text'
                placeholder={t('Enter Short Description', { ns: 'static' })}
                {...register('short_desc', {
                  required: t('Short description is required', {
                    ns: 'static',
                  }),
                  maxLength: {
                    value: 150,
                    message: t(
                      'Short description should not exceed 150 characters',
                      {
                        ns: 'static',
                      }
                    ),
                  },
                })}
                className='w-full border bg-white border-[#2525251A] rounded-[52px] focus:outline-none px-4 py-3'
              />

              {/* Error message from RHF */}
              {errors.short_desc && (
                <div className='text-red-500 text-sm'>
                  {errors.short_desc.message}
                </div>
              )}

              {/* Live character counter + warning */}
              <p
                className={`text-sm mt-1 ${
                  (watch('short_desc')?.length || 0) > 150
                    ? 'text-red-500'
                    : 'text-gray-500'
                }`}
              >
                {watch('short_desc')?.length || 0} / 150
                {(watch('short_desc')?.length || 0) > 150 &&
                  ` – ${t('You have exceeded the 150-characters limit', {
                    ns: 'static',
                  })}`}
              </p>
            </div>
          </div>

          {/* <div className='mt-3'>
            <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
              {t('Full Description')}
            </label>
            <textarea
              rows={3}
              {...register(`full_desc`)}
              className='w-full border px-4 py-2 rounded'
              placeholder={t('Type description')}
            />
          </div> */}
        </div>

        <div className='space-y-4'>
          <h2 className='text-[20px] font-bold text-[#252525]'>
            {t('Pricing & Redemption', { ns: 'static' })}
          </h2>
          {/* <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Original Price', { ns: 'static' })}
              </label>
              <input
                type='number'
                min={0}
                placeholder={t('Enter original price')}
                {...register('originalPrice', { required: true })}
                className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
              />
              {errors.originalPrice && (
                <div className='text-red-500 text-sm'>
                  {t('Original price is required', { ns: 'static' })}
                </div>
              )}
            </div>

            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Discounted Price', { ns: 'static' })}
              </label>
              <input
                type='number'
                min={0}
                placeholder={t('Enter discount price')}
                {...register('discountedPrice', { required: true })}
                className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3'
              />
              {errors.discountedPrice && (
                <div className='text-red-500 text-sm'>
                  {t('Discounted price is required', { ns: 'static' })}
                </div>
              )}
            </div>
          </div> */}
        </div>
        <div className='grid md:grid-cols-2 gap-4'>
          <div>
            <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
              {t('Redemption Type', { ns: 'static' })}
            </label>
            <div className='relative w-full'>
              <select
                onChange={handleRedemptionChange}
                value={redemptionType}
                className={`w-full border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 pr-10 appearance-none ${
                  formError.redemptionType ? 'border-red-500' : ''
                }`}
              >
                <option value='' disabled hidden>
                  {t('Select Type', { ns: 'static' })}
                </option>
                <option value='Beauty'>{t('Beauty', { ns: 'static' })}</option>
                <option value='Health'>{t('Health', { ns: 'static' })}</option>
                <option value='Fitness'>
                  {t('Fitness', { ns: 'static' })}
                </option>
              </select>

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

            {formError.redemptionType && (
              <p className='text-red-500 text-sm mt-1'>
                {formError.redemptionType}
              </p>
            )}
          </div>

          <div>
            <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
              {t('Total Available Coupons', { ns: 'static' })}
            </label>
            <input
              type='number'
              min={0}
              placeholder={t('Enter coupon count')}
              {...register('redemptions_limit', { required: true })}
              className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
            />
            {errors.redemptions_limit && (
              <div className='text-red-500 text-sm'>
                {t('Total coupons are required', { ns: 'static' })}
              </div>
            )}
          </div>
        </div>
        {/*
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
          <div className='w-full'>
            <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
              {t('Start Date', { ns: 'static' })}
            </label>
            <div className='w-full'>
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                placeholderText={t('Select start date')}
                dateFormat='d MMMM yyyy'
                customInput={<CustomInput />}
                wrapperClassName='w-full'
              />
            </div>
            {formError.startDate && (
              <p className='text-red-500 text-sm mt-1'>{formError.startDate}</p>
            )}
          </div>
          <div className='w-full'>
            <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
              {t('End Date', { ns: 'static' })}
            </label>
            <div className='w-full'>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                minDate={startDate}
                placeholderText={t('Select end date')}
                dateFormat='d MMMM yyyy'
                customInput={<CustomInput />}
                wrapperClassName='w-full'
              />
            </div>
            {formError.endDate && (
              <p className='text-red-500 text-sm mt-1'>{formError.endDate}</p>
            )}
          </div>
        </div>
        */}

        {/* ============================================================ */}
        <div className='w-full relative'>
          <label className='block text-[25px] font-bold mb-1 text-[#323232]'>
            {t('Packages', { ns: 'static' })}
          </label>
          {fields.map((item, index) => (
            <div key={item.id} className='relative border p-3 rounded mb-4'>
              {/* Remove Button */}
              {fields.length > 1 && (
                <Button
                  type='button'
                  onClick={() => remove(index)}
                  className='absolute top-2 right-2 bg-red-500 text-white hover:bg-red-700 hover:text-white cursor-pointer px-4 py-1 rounded'
                >
                  X
                </Button>
              )}

              {/* Title */}
              <div style={{ marginTop: '30px' }}>
                <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                  {t('Package Offer Title')}
                </label>
                {/* <input
                  type='text'
                  {...register(`packages.${index}.title`)}
                  className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
                  placeholder={t('Enter offer title')}
                /> */}

                <input
                  type='text'
                  {...register(`packages.${index}.title`, {
                    required: 'Title is required',
                  })}
                  className='w-full border bg-white border-[#2525251A] rounded-[52px] focus:outline-none px-4 py-3'
                  placeholder={t('Enter offer title')}
                />

                {errors?.packages?.[index]?.title && (
                  <p className='text-red-500 text-sm'>
                    {t('Title is required')}
                  </p>
                )}
              </div>

              {/* Prices */}
              <div className='grid grid-cols-2 gap-4 mt-3'>
                <div>
                  <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                    {t('Original Price')}
                  </label>
                  <input
                    type='number'
                    min={0}
                    {...register(`packages.${index}.originalPrice`)}
                    className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
                  />
                </div>
                <div>
                  <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                    {t('Discounted Price')}
                  </label>
                  <input
                    type='number'
                    min={0}
                    {...register(`packages.${index}.discountedPrice`)}
                    className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
                  />
                </div>
              </div>

              {/* Dates */}
              <div className='grid grid-cols-2 gap-4 mt-3'>
                {/* Start Date */}
                <div>
                  <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                    {t('Start Date')}
                  </label>
                  <Controller
                    control={control}
                    name={`packages.${index}.startDate`}
                    rules={{ required: true }}
                    render={({ field }) => (
                      <DatePicker
                        selected={field.value ? new Date(field.value) : null}
                        onChange={(date) => field.onChange(date)}
                        selectsStart
                        startDate={field.value ? new Date(field.value) : null}
                        endDate={
                          getValues(`packages.${index}.endDate`)
                            ? new Date(getValues(`packages.${index}.endDate`))
                            : null
                        }
                        placeholderText={t('Select start date')}
                        dateFormat='d MMMM yyyy'
                        customInput={<CustomInput />}
                        wrapperClassName='w-full'
                      />
                    )}
                  />
                  {errors?.packages?.[index]?.startDate && (
                    <p className='text-red-500 text-sm'>
                      {t('Start Date is required')}
                    </p>
                  )}
                </div>

                {/* End Date */}
                <div>
                  <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                    {t('End Date')}
                  </label>
                  <Controller
                    control={control}
                    name={`packages.${index}.endDate`}
                    rules={{ required: true }}
                    render={({ field }) => (
                      <DatePicker
                        selected={field.value ? new Date(field.value) : null}
                        onChange={(date) => field.onChange(date)}
                        selectsEnd
                        startDate={
                          getValues(`packages.${index}.startDate`)
                            ? new Date(getValues(`packages.${index}.startDate`))
                            : null
                        }
                        endDate={field.value ? new Date(field.value) : null}
                        minDate={
                          getValues(`packages.${index}.startDate`)
                            ? new Date(getValues(`packages.${index}.startDate`))
                            : null
                        }
                        placeholderText={t('Select end date')}
                        dateFormat='d MMMM yyyy'
                        customInput={<CustomInput />}
                        wrapperClassName='w-full'
                      />
                    )}
                  />
                  {errors?.packages?.[index]?.endDate && (
                    <p className='text-red-500 text-sm'>
                      {errors.packages[index].endDate.message ||
                        t('End Date is required')}
                    </p>
                  )}
                </div>
              </div>

              {/* Status */}
              <div className='mt-3'>
                <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                  {t('Status')}
                </label>
                <select
                  {...register(`packages.${index}.status`)}
                  className='w-full border bg-white border-[#2525251A] rounded-[52px]  focus:outline-none px-4 py-3 '
                >
                  <option value=''>{t('Select Status')}</option>
                  <option value='ACTIVE'>{t('Active')}</option>
                  <option value='PENDING'>{t('Pending')}</option>
                </select>
              </div>

              {/* Description */}
              <div className='mt-3'>
                <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                  {t('Full Description')}
                </label>
                <textarea
                  rows={3}
                  {...register(`packages.${index}.fullDescription`)}
                  className='w-full border px-4 py-2 rounded'
                  placeholder={t('Type description')}
                />
                {errors?.packages?.[index]?.fullDescription && (
                  <p className='text-red-500 text-sm'>
                    {t('Description is required')}
                  </p>
                )}
              </div>
            </div>
          ))}
          <Button
            type='button'
            onClick={() =>
              append({
                title: '',
                originalPrice: '',
                discountedPrice: '',
                startDate: null,
                endDate: null,
                status: '',
                fullDescription: '',
              })
            }
            className='bg-blue-500 text-white hover:bg-blue-700 hover:text-white cursor-pointer px-4 py-2 rounded'
          >
            + {t('Add Package')}
          </Button>
        </div>

        {/* ============================================================ */}
        <div
          style={{ marginTop: '50px' }}
          className='flex flex-col border border-dashed border-[#17642f] rounded-[12px] px-4 py-9 items-center justify-center cursor-pointer'
        >
          {previewImages.length > 0 ? (
            <div className='flex flex-wrap gap-4'>
              {previewImages.map((img, index) => (
                <div key={index} className='mt-4 relative'>
                  <img
                    src={img}
                    alt={`Preview ${index}`}
                    className='w-40 h-auto rounded-lg border border-gray-300'
                  />
                  <button
                    type='button'
                    className='bg-white rounded-full p-1 absolute top-2 right-2'
                    onClick={() => handleDeleteFile(index)}
                  >
                    <MdDelete className='w-5 h-5 cursor-pointer' />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <label
                htmlFor='file-upload'
                className='flex flex-col items-center justify-center cursor-pointer'
              >
                <img
                  src={fileIcon}
                  alt='File'
                  className='md:w-11 md:h-11 h-6 w-6 mb-2'
                />
                <span className='text-[15px] text-[#252525] font-semibold'>
                  {t('Tap to upload images', { ns: 'static' })}
                </span>
                <span className='text-[13px] text-[#7cae8c] font-medium'>
                  {t('File must be SVG, JPEG, JPG, or PNG.', { ns: 'static' })}
                </span>
              </label>
              <input
                type='file'
                accept='image/*'
                className='hidden'
                id='file-upload'
                multiple
                onChange={handleFileChange}
              />
            </div>
          )}

          {/* Validation error */}
          {errors.files && (
            <p className='text-red-500 text-sm'>{errors.files.message}</p>
          )}
        </div>

        <div>
          <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
            {t('Admin Note (Optional)', { ns: 'static' })}
          </label>
          <textarea
            rows='4'
            placeholder={t('Type Note', { ns: 'static' })}
            {...register('adminNote')}
            className='w-full border bg-white border-[#2525251A] rounded-[12px]  focus:outline-none px-4 py-3 '
          ></textarea>
        </div>

        <div className='grid sm:grid-cols-3 gap-4 mt-6 grid-cols-1'>
          <div className='sm:col-span-1 col-span-1 w-full'>
            <button
              onClick={handleSubmit((onSubmit) =>
                handleSubmitOffer(onSubmit, 'DRAFT')
              )}
              type='button'
              className='border-1 w-full border-black text-gray-700 py-[15px] rounded-full px-4 hover:bg-gray-100 cursor-pointer'
            >
              {t('Save as Draft', { ns: 'static' })}
            </button>
          </div>
          <div className='sm:col-span-2 col-span-1'>
            <button
              type='submit'
              className=' bg-orange-500 text-white py-[15px] rounded-full px-4 w-full hover:bg-orange-600 cursor-pointer'
            >
              {t('Publish Now', { ns: 'static' })}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CreateOfferForm
