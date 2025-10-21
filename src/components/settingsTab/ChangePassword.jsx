import React, { useState } from 'react'
import { Input } from '../ui/input'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import { UseGetLoggedinUserData } from '@/hooks/react-query/UseGetLoggedinUserData'
import { updateResetUserPassowrd } from '@/api/services/UserServices'

const ChangePassword = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()

  const passwordSchema = z
    .object({
      oldpassword: z.string().min(1, 'Old password is required'),
      password: z
        .string()
        .min(6, 'Password should be at least 6 characters')
        .regex(
          /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?]).{6,}$/,
          'Password must contain at least one uppercase letter, one number, and one special character'
        ),
      confirmPass: z
        .string()
        .min(6, 'Password should be at least 6 characters'),
    })
    .refine((data) => data.password === data.confirmPass, {
      message: 'Passwords do not match',
      path: ['confirmPass'],
    })

  const [isPasswordVisible, setIsPasswordVisible] = useState(true)
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(true)
  const [isOldPasswordVisible, setIsOldPasswordVisible] = useState(true)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(passwordSchema),
  })

  const { data: SingleUser } = UseGetLoggedinUserData()
  const SingleUserData = SingleUser?.payload || null
  // console.log('SingleUserData: ', SingleUserData)
  const id = Number(SingleUserData?.id)
  const { mutateAsync, isLoading } = useMutation({
    mutationFn: updateResetUserPassowrd,
    onSuccess: () => {
      queryClient.invalidateQueries(['user'])
      toast.success('Password updated successfully')
      reset()
    },
  })

  const handleUpdateUser = async (data) => {
    const payload = {
      id,
      formData: {
        oldpassword: data.oldpassword,
        password: data.password,
      },
    }

    try {
      await toast.promise(mutateAsync(payload), {
        loading: 'Updating...',
        error: 'Password updation failed',
      })
    } catch (error) {
      console.error('Password update error:', error)
    }
  }

  return (
    <div className='flex-1 lg:flex-[0.60] flex flex-col gap-5 bg-gray-50 rounded p-5'>
      <h1 className='text-xl font-semibold mb-2'>
        {t('Change Password', { ns: 'static' })}
      </h1>

      <form onSubmit={handleSubmit(handleUpdateUser)} className='space-y-4'>
        {/* Old Password */}
        <div className='relative'>
          <label className='block font-medium mb-1' htmlFor='oldpassword'>
            {t('Old Password', { ns: 'static' })}
          </label>
          <div className='relative' dir='ltr'>
            <Input
              id='oldpassword'
              type={!isOldPasswordVisible ? 'text' : 'password'}
              {...register('oldpassword')}
              className='rounded-full placeholder:font-bold bg-white py-[25px] px-[20px] pr-11'
              placeholder='* * * * * * * * * * * * '
            />
            {isOldPasswordVisible ? (
              <EyeOff
                onClick={() => setIsOldPasswordVisible(false)}
                className='absolute right-3 top-[18px] cursor-pointer w-5 h-5'
              />
            ) : (
              <Eye
                onClick={() => setIsOldPasswordVisible(true)}
                className='absolute right-3 top-[18px] cursor-pointer w-5 h-5'
              />
            )}
            {errors.oldpassword && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.oldpassword.message}
              </p>
            )}
          </div>
        </div>

        {/* New Password */}
        <div className='relative'>
          <label className='block font-medium mb-1' htmlFor='password'>
            {t('New Password')}
          </label>
          <div className='relative' dir='ltr'>
            <Input
              id='password'
              type={!isPasswordVisible ? 'text' : 'password'}
              {...register('password')}
              placeholder='* * * * * * * * * * * * '
              className='rounded-full placeholder:font-bold bg-white py-[25px] px-[20px] pr-11'
            />
            {isPasswordVisible ? (
              <EyeOff
                onClick={() => setIsPasswordVisible(false)}
                className='absolute right-3 top-[18px] cursor-pointer w-5 h-5'
              />
            ) : (
              <Eye
                onClick={() => setIsPasswordVisible(true)}
                className='absolute right-3 top-[18px] cursor-pointer w-5 h-5'
              />
            )}
            {errors.password && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.password.message}
              </p>
            )}
          </div>
        </div>

        {/* Confirm Password */}
        <div className='relative'>
          <label className='block font-medium mb-1' htmlFor='confirmPassword'>
            {t('Confirm Password')}
          </label>
          <div className='relative' dir='ltr'>
            <Input
              id='confirmPassword'
              type={!isConfirmPasswordVisible ? 'text' : 'password'}
              {...register('confirmPass')}
              placeholder='* * * * * * * * * * * * '
              className='rounded-full placeholder:font-bold bg-white py-[25px] px-[20px] pr-11'
            />
            {isConfirmPasswordVisible ? (
              <EyeOff
                onClick={() => setIsConfirmPasswordVisible(false)}
                className='absolute right-3 top-[18px] cursor-pointer w-5 h-5'
              />
            ) : (
              <Eye
                onClick={() => setIsConfirmPasswordVisible(true)}
                className='absolute right-3 top-[18px] cursor-pointer w-5 h-5'
              />
            )}
            {errors.confirmPass && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.confirmPass.message}
              </p>
            )}
          </div>
        </div>

        <button
          type='submit'
          disabled={isLoading}
          className='w-full cursor-pointer bg-orange-500 text-white font-semibold py-4 rounded-full hover:bg-orange-600 transition'
        >
          {t('Save Changes', { ns: 'static' })}
        </button>
      </form>
    </div>
  )
}

export default ChangePassword
