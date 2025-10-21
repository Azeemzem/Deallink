import React, { forwardRef, useEffect, useState } from 'react'
import arrowleft from '@/assets/images/arrow_left.png'
import { useTranslation } from 'react-i18next'
import calendarIcon from '@/assets/svgs/calendar-2.svg'
import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { QUERYKEYS } from '@/config/Query'
import { useNavigate, useParams } from 'react-router-dom'
import fileIcon from '@/assets/svgs/file-upload.svg'
import { UseGetSingleUserData } from '@/hooks/react-query/UseGetSingleUserData'
import { updateUser } from '@/api/services/UserServices'
import { getImageUrl } from '@/utils/locales/getImageUrl'
import { MdDelete } from 'react-icons/md'
import i18n from '@/utils/i18n'

const EditUserPage = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { id } = useParams()
  const [file, setFile] = useState(null)
  const [previewImage, setPreviewImage] = useState(null)
  const [status, setStatus] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm()

  const { data: SingleUser } = UseGetSingleUserData(id)
  const SingleUserData = SingleUser?.payload || null

  useEffect(() => {
    if (SingleUserData) {
      const imgUrlSrc = getImageUrl(SingleUserData?.image)
      fetch(imgUrlSrc)
        .then((res) => res.blob())
        .then((blob) => {
          const imageFile = new File([blob], 'user-image.jpg', {
            type: blob.type,
          })
          setFile(imageFile)
        })
      setPreviewImage(imgUrlSrc)

      setValue('name', SingleUserData.name)
      setValue('email', SingleUserData.email)
      setValue('status', SingleUserData.status)
      setStatus(SingleUserData.status)
    }
  }, [SingleUserData, setValue])

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0]
    if (selectedFile) {
      setFile(selectedFile)
      if (selectedFile.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onloadend = () => {
          setPreviewImage(reader.result)
        }
        reader.readAsDataURL(selectedFile)
      }
    }
  }

  const currentlanguage = i18n.language === 'ar' ? 'ARABIC' : 'ENGLISH'

  const handleDeleteFile = () => {
    setFile(null)
    setPreviewImage(null)
  }

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERYKEYS.USERS.LIST] })
      navigate('/admin/users')
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to update user')
    },
  })

  const handleUpdateUser = async (data) => {
    const formData = new FormData()

    formData.append('name', data.name)
    formData.append('email', data.email)
    formData.append('status', data.status)
    formData.append('language', currentlanguage)

    if (file) {
      formData.append('image', file)
    }

    await toast.promise(mutateAsync({ id, formData }), {
      loading: t('Updating user...', { ns: 'static' }),
      success: t('User updated successfully!', { ns: 'static' }),
      error: (err) =>
        err?.response?.data?.message ||
        t('Failed to update user', { ns: 'static' }),
    })
  }

  return (
    <div className='min-h-screen overflow-y-auto flex flex-col flex-1 py-[15px]'>
      <button
        onClick={() => navigate('/admin/users')}
        className='text-orange-500 flex items-center gap-[5px] text-left cursor-pointer'
      >
        <img src={arrowleft} className='w-6 h-6' alt='Back Arrow' />
        <span className='text-[#252525] font-bold md:text-[25px] text-[16px]'>
          {t('Edit User', { ns: 'static' })}
        </span>
      </button>

      <form
        onSubmit={handleSubmit(handleUpdateUser)}
        className='rounded-2xl px-6 py-4 space-y-5 w-full'
      >
        <p className='text-[20px] font-bold text-[#252525]'>
          {t('User Details', { ns: 'static' })}
        </p>
        <div className='space-y-4'>
          <div className='relative w-full'>
            <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
              {t('Name', { ns: 'static' })}
            </label>
            <input
              type='text'
              placeholder={t('Enter user name', { ns: 'static' })}
              {...register('name', { required: true })}
              className='w-full border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 focus:outline-none'
            />
            {errors.name && (
              <div className='text-red-500 text-sm'>
                {t('User name is required', { ns: 'static' })}
              </div>
            )}
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Email', { ns: 'static' })}
              </label>
              <input
                disabled
                type='email'
                placeholder={t('Enter user email', { ns: 'static' })}
                {...register('email', { required: true })}
                className='w-full border bg-[#cfcece1a] border-[#2525251A] rounded-[52px] px-4 py-3 focus:outline-none'
              />
              {errors.email && (
                <div className='text-red-500 text-sm'>
                  {t('Email is required', { ns: 'static' })}
                </div>
              )}
            </div>

            <div>
              <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
                {t('Status', { ns: 'static' })}
              </label>
              <select
                {...register('status', { required: true })}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value)
                  setValue('status', e.target.value)
                }}
                className='w-full border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 focus:outline-none appearance-none'
              >
                <option value='' disabled>
                  {t('Select Status')}
                </option>
                <option value='ACTIVE'>{t('Active')}</option>
                <option value='INACTIVE'>{t('Inactive')}</option>
                <option value='BLOCKED'>{t('Blocked')}</option>
              </select>
              {errors.status && (
                <p className='text-red-500 text-sm mt-1'>
                  {t('Status is required', { ns: 'static' })}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className='block text-[15px] font-bold mb-1 text-[#323232]'>
              {t('Profile Image', { ns: 'static' })}
            </label>

            <div className='flex flex-col border border-dashed border-[#17642f] rounded-[12px] px-4 py-9 items-center justify-center cursor-pointer'>
              {previewImage ? (
                <div className='mt-4 relative'>
                  <img
                    src={previewImage}
                    alt='Preview'
                    className='w-40 h-auto rounded-lg border border-gray-300'
                  />
                  <button
                    type='button'
                    className='bg-white rounded-full p-1 absolute top-2 right-2'
                    onClick={handleDeleteFile}
                  >
                    <MdDelete className='w-5 h-5 cursor-pointer' />
                  </button>
                </div>
              ) : (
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
                    {t('Tap to upload an image', { ns: 'static' })}
                  </span>
                  <span className='text-[13px] text-[#7cae8c] font-medium'>
                    {t('File must be SVG, JPEG, JPG, or PNG.', {
                      ns: 'static',
                    })}
                  </span>
                  <input
                    type='file'
                    accept='image/*'
                    className='hidden'
                    id='file-upload'
                    onChange={handleFileChange}
                  />
                </label>
              )}
            </div>
          </div>
        </div>

        <div className='sm:col-span-2 col-span-1'>
          <button
            type='submit'
            className='bg-orange-500 text-white py-[15px] rounded-full px-4 w-full hover:bg-orange-600 cursor-pointer'
          >
            {t('Publish Now', { ns: 'static' })}
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditUserPage
