import React, { forwardRef, useEffect, useState } from 'react'
import arrowleft from '@/assets/images/arrow_left.png'
import { useTranslation } from 'react-i18next'
import calendarIcon from '@/assets/svgs/calendar-2.svg'
import fileIcon from '@/assets/svgs/file-upload.svg'
import { useForm } from 'react-hook-form'
import { MdDelete } from 'react-icons/md'
import dayjs from 'dayjs'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { QUERYKEYS } from '@/config/Query'
import { useNavigate, useParams } from 'react-router-dom'
import { getImageUrl } from '@/utils/locales/getImageUrl'
import { updateAdminCategory } from '@/api/services/CategoryServices'
import { UseGetSingleCategoryData } from '@/hooks/react-query/UseGetSingleCategoryData'
import i18n from '@/utils/i18n'

// const CustomInput = forwardRef(({ value, onClick, placeholder }, ref) => (
//   <div className='relative w-full'>
//     <button
//       type='button'
//       onClick={onClick}
//       ref={ref}
//       className='w-full text-left border bg-white border-[#2525251A] rounded-[52px] px-4 py-3 pr-12'
//     >
//       <span className='text-gray-500'>{value || placeholder}</span>
//     </button>
//     <img
//       src={calendarIcon}
//       alt='Calendar'
//       className='w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none'
//     />
//   </div>
// ))

const EditCategoryPage = () => {
  const { t } = useTranslation()
  const [file, setFile] = useState(null)
  const [previewImage, setPreviewImage] = useState(null)
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { id } = useParams()

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    trigger,
  } = useForm()

  const { data: SingleCategory } = UseGetSingleCategoryData(id)
  const currentlanguage = i18n.language === 'ar' ? 'ARABIC' : 'ENGLISH'
  const SingleCategoryData = SingleCategory?.payload || null

  useEffect(() => {
    if (SingleCategoryData) {
      const imgUrlSrc = getImageUrl(SingleCategoryData?.icon)
      console.log('imgUrlSrc category: ', imgUrlSrc)
      fetch(imgUrlSrc)
        .then((res) => res.blob())
        .then((blob) => {
          const file = new File([blob], 'category-image.jpg', {
            type: blob.type,
          })
          setFile(file)
        })

      setValue('title', SingleCategoryData.title)
      setPreviewImage(imgUrlSrc)
    }
  }, [SingleCategoryData])

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0]
    setFile(selectedFile || null)
    setValue('file', selectedFile || null)
    trigger('file')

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

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: updateAdminCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERYKEYS.CATEGORIES.LIST],
      })
      navigate('/admin/adminCategory')
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to update category')
    },
  })

  const handleEditCategory = async (data) => {
    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('language', currentlanguage)
    if (file) {
      formData.append('icon', file)
    }

    await toast.promise(mutateAsync({ id, formData }), {
      loading: t('Updating category...', { ns: 'static' }),
      success: t('Category updated successfully!', { ns: 'static' }),
      error: (err) =>
        err?.response?.data?.message ||
        t('Failed to update category', { ns: 'static' }),
    })
  }

  const handleDeleteFile = () => {
    setFile(null)
    setPreviewImage(null)
    setValue('file', null)
    trigger('file')
  }

  return (
    <div className='min-h-screen overflow-y-auto flex flex-col flex-1 py-[15px]'>
      <button
        onClick={() => navigate('/admin/adminCategory')}
        className='text-orange-500 flex gap-[5px] mb-4 text-left cursor-pointer'
      >
        <img src={arrowleft} className='w-6 h-6' alt='Back Arrow' />
        <span>{t('Edit Category', { ns: 'static' })}</span>
      </button>

      <form
        onSubmit={handleSubmit(handleEditCategory)}
        className='rounded-2xl p-6 space-y-6 w-full'
      >
        {/* Title */}
        <div className='space-y-2'>
          <label className='block text-sm font-medium text-gray-700'>
            {t('Category Title', { ns: 'static' })}
          </label>
          <input
            type='text'
            placeholder={t('Enter category name')}
            className='w-full border bg-white border-gray-300 rounded-full px-4 p-2 focus:outline-none focus:ring-2 focus:ring-orange-400'
            {...register('title', {
              required: t('Please enter category title', { ns: 'static' }),
            })}
          />
          {errors.title && (
            <p className='text-red-500 text-sm'>{errors.title.message}</p>
          )}
        </div>

        {/* File Upload */}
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
                  {t('File must be SVG, JPEG, JPG, or PNG.', { ns: 'static' })}
                </span>
              </label>
              <input
                type='file'
                accept='image/*'
                className='hidden'
                id='file-upload'
                {...register('file', {
                  required: t('Please upload an image', { ns: 'static' }),
                })}
                onChange={handleFileChange}
              />
            </div>
          )}
        </div>
        {errors.file && (
          <p className='text-red-500 text-sm'>{errors.file.message}</p>
        )}

        {/* Submit Button */}
        <div className='flex flex-col sm:flex-row gap-4 pt-4'>
          <button
            type='submit'
            className='flex-1 cursor-pointer bg-orange-500 text-white py-2 rounded-full px-4 hover:bg-orange-600'
            disabled={isLoading}
          >
            {isLoading
              ? t('Updating...', { ns: 'static' })
              : t('Publish Now', { ns: 'static' })}
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditCategoryPage
