import React, { useEffect, useState } from 'react'
import { Input } from '@/components/ui/input'
import { useTranslation } from 'react-i18next'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import { useForm, Controller } from 'react-hook-form'
import { useUserStore } from '@/store/useUserStore'
import fileIcon from '@/assets/svgs/file-upload.svg'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateUser } from '@/api/services/UserServices'
import { toast } from 'react-hot-toast'
import { QUERYKEYS } from '@/config/Query'
import { UseGetLoggedinUserData } from '@/hooks/react-query/UseGetLoggedinUserData'
import { getImageUrl } from '@/utils/locales/getImageUrl'
import { MdDelete } from 'react-icons/md'

const ProfileSettings = () => {
  const { t } = useTranslation()
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm()

  const queryClient = useQueryClient()

  const { data: SingleUser } = UseGetLoggedinUserData()
  const SingleUserData = SingleUser?.payload || null

  const [file, setFile] = useState(null)
  const [previewImage, setPreviewImage] = useState(null)
  const [country, setCountry] = useState('us') // default

  // console.log('SingleUserData: ', SingleUserData)
  // console.log('File: ', file)

  useEffect(() => {
    if (SingleUserData) {
      setValue('name', SingleUserData.name)
      setValue('email', SingleUserData.email)
      setValue('bussiness_name', SingleUserData.bussiness_name)
      setValue('number', SingleUserData.number || '')

      const imgUrlSrc = getImageUrl(SingleUserData.image)
      if (imgUrlSrc) {
        fetch(imgUrlSrc)
          .then((res) => res.blob())
          .then((blob) => {
            const file = new File([blob], 'user-image.png', {
              type: blob.type,
            })
            setFile(file)
          })
          .catch(() => {})
      }

      setPreviewImage(imgUrlSrc || null)
    }
  }, [SingleUserData, setValue])

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERYKEYS.USERS.LIST] })
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to update user')
    },
  })
  const handleDeleteFile = () => {
    setFile(null)
    setPreviewImage(null)
    setValue('file', null)
  }

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewImage(reader.result)
      }
      reader.readAsDataURL(selectedFile)
    } else {
      setPreviewImage(null)
    }
  }

  const handleUpdateUser = async (data) => {
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('email', data.email)
    formData.append('number', data.number)
    formData.append('bussiness_name', data.bussiness_name)
    if (file) {
      formData.append('image', file)
    }
    await toast.promise(mutateAsync({ id: SingleUserData?.id, formData }), {
      loading: t('Updating user...', { ns: 'static' }),
      success: t('User updated successfully!', { ns: 'static' }),
      error: (err) =>
        err?.response?.data?.message ||
        t('Failed to update user', { ns: 'static' }),
    })
  }

  return (
    <form
      onSubmit={handleSubmit(handleUpdateUser)}
      className='w-full md:w-[80%]'
    >
      <div className='flex-1 lg:flex-[0.60] flex-col gap-[20px]'>
        <div>
          <label className='text-[15px]  px-3 kumbh_sans_sami_bold my-[14px]'>
            {t('Business Name', { ns: 'static' })}
          </label>
          <Input
            type='text'
            placeholder={t('Enter your business name', { ns: 'static' })}
            {...register('bussiness_name', { required: true })}
            className='w-full border bg-white border-[#2525251A] py-[25px] px-[20px] rounded-full focus:outline-none'
          />
          {errors.bussiness_name && (
            <div className='text-red-500 text-sm'>
              {t('Business name is required', { ns: 'static' })}
            </div>
          )}
        </div>

        <div className='flex gap-[14px] my-[20px]'>
          <div className='w-full'>
            <label className='text-[15px]  px-3 kumbh_sans_sami_bold'>
              {t("Owner's Name", { ns: 'static' })}
            </label>
            <Input
              type='text'
              placeholder={t('Enter your name', { ns: 'static' })}
              {...register('name', { required: true })}
              className='w-full border bg-white border-[#2525251A] py-[25px] px-[20px] rounded-full focus:outline-none'
            />
            {errors.name && (
              <div className='text-red-500 text-sm'>
                {t('User name is required', { ns: 'static' })}
              </div>
            )}
          </div>
        </div>

        <div className='flex gap-[14px] my-[20px]'>
          <div className='w-full'>
            <label className='text-[15px]  px-3 kumbh_sans_sami_bold'>
              {t('Email Address', { ns: 'static' })}
            </label>
            <Input
              disabled
              type='email'
              placeholder={t('Enter your email', { ns: 'static' })}
              {...register('email', { required: true })}
              className='w-full border bg-white border-[#2525251A] py-[25px] px-[20px] rounded-full focus:outline-none'
            />
            {errors.email && (
              <div className='text-red-500 text-sm'>
                {t('Email is required', { ns: 'static' })}
              </div>
            )}
          </div>
        </div>

        <div className='w-full'>
          <label className='text-[15px]  px-3 kumbh_sans_sami_bold'>
            {t('Phone Number', { ns: 'static' })}
          </label>
          <div className='w-full' dir='ltr'>
            <Controller
              name='number'
              control={control}
              defaultValue=''
              rules={{ required: 'Phone number is required' }}
              render={({ field, fieldState }) => (
                <>
                  <PhoneInput
                    {...field}
                    value={field.value}
                    // country='us' // <-- now static for USA only
                    country={country} // <-- now dynamic
                    onChange={(value, countryData) => {
                      field.onChange(value)
                      setCountry(countryData?.countryCode) // keep country code dynamic in sync
                    }}
                    inputClass='!w-full !rounded-full !border !border-gray-300 !pl-13 !pr-4 !py-6 !text-sm'
                    buttonClass='!rounded-l-full !border-r !border-gray-300'
                    inputProps={{
                      name: 'number',
                      required: true,
                    }}
                  />

                  {fieldState.error && (
                    <p className='text-red-600 text-sm mt-2 bg-red-100 p-2 rounded'>
                      {fieldState.error.message}
                    </p>
                  )}
                </>
              )}
            />
          </div>
        </div>

        {/* ============================================================ */}

        <div className='w-full my-[20px]'>
          <label className='text-[15px]  px-3 kumbh_sans_sami_bold'>
            {t('Profile Image', { ns: 'static' })}
          </label>

          <div className='flex flex-col border border-dashed border-[#17642f] rounded-[12px] px-4 py-9 items-center justify-center'>
            {previewImage ? (
              <div className='mt-4 relative'>
                <img
                  src={previewImage}
                  alt='Preview'
                  className='w-40 h-auto rounded-lg border border-gray-300'
                />
                <button
                  className='bg-white rounded-full p-1 absolute top-2 right-2'
                  onClick={handleDeleteFile}
                >
                  <MdDelete className='w-5 h-5 cursor-pointer' />
                </button>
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
                    {t('Tap to upload an image', { ns: 'static' })}
                  </span>
                  <span className='text-[13px] text-[#7cae8c] font-medium'>
                    {t('File must be SVG, JPEG, JPG, or PNG.', {
                      ns: 'static',
                    })}
                  </span>
                </label>
                <input
                  type='file'
                  accept='image/*'
                  className='hidden'
                  id='file-upload'
                  onChange={handleFileChange}
                />
              </div>
            )}
          </div>

          <button
            className='mt-[25px] w-full text-white cursor-pointer bg-[#FE7D13] rounded-full py-[20px] px-[20px]'
            type='submit'
          >
            <h3 className='font-medium'>
              {t('Save Changes', { ns: 'static' })}
            </h3>
          </button>
        </div>
      </div>
    </form>
  )
}

export default ProfileSettings
