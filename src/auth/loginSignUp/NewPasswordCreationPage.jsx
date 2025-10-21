import React, { useState } from 'react'
import loginLeft from '@/assets/images/loginLeft.png'
import loginRight from '@/assets/images/loginRight.png'
import UseDynamicNamespace from '../../components/useDynamicNamespace'
import { useTranslation } from 'react-i18next'
import { useMutation } from '@tanstack/react-query'
import { ResetPasswordMutation } from '@/api/services/AuthServices'
import dealLinkArbicName from '../../assets/svgs/dealLinkArbicName.svg'
import dealLinkEnglishName from '../../assets/svgs/dealLinkEnglishName.svg'
import toast from 'react-hot-toast'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ClipLoader } from 'react-spinners'
import { useNavigate } from 'react-router-dom'
import i18n from '@/utils/i18n'
import { Input } from '@/components/ui/input'
import { Eye, EyeOff } from 'lucide-react'
const NewPasswordCreationPage = () => {
  const ns = UseDynamicNamespace()
  const currentLang = i18n.language === 'ar' ? 'ARABIC' : 'ENGLISH'
  const { t } = useTranslation([ns, 'static'])
  const navigate = useNavigate()
  const schema = z
    .object({
      password: z
        .string()
        .min(6, 'Password should be at least 6 characters')
        .regex(
          /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\[\]{};':"\\|,.<>\/?]).{6,}$/,
          'Password must contain at least one uppercase letter, one number, and one special character'
        ),
      confirmPass: z.string().min(6, 'Confirm Password is required'),
    })
    .refine((data) => data.password === data.confirmPass, {
      message: 'Passwords do not match',
      path: ['confirmPass'],
    })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onTouched',
  })

  const { mutateAsync, isPending } = useMutation({
    mutationFn: ResetPasswordMutation,
    onSuccess: () => {
      navigate('/login')
      localStorage.removeItem('Reset-token')
      localStorage.removeItem('forgot-id')
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })

  const [isPasswordVisible, setIsPasswordVisible] = useState(true)
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(true)

  const handleResendPassword = async (data) => {
    const token = localStorage.getItem('Reset-token')
    const forgotId = localStorage.getItem('forgot-id')
    console
    try {
      await toast.promise(
        mutateAsync({
          id: forgotId,
          password: data.password,
          token: token,
        }),
        {
          loading: 'Resetting Password...',
          success: 'Password Reset Successfully',
        }
      )
    } catch (error) {
      console.error('Mutation Error:', error)
    }
  }

  return (
    <div className='relative min-h-screen overflow-x-hidden  md:px-[49px]  py-[29px] bg-gray-50 flex items-center justify-center '>
      {/* Left Background Image */}
      <img
        src={loginLeft}
        alt='Decor Left'
        className='hidden md:block max-w-[424px] max-h-[315px]  absolute -left-[10px] bottom-0 h-full  object-contain pointer-events-none z-0'
      />

      {/* Right Background Image */}
      <img
        src={loginRight}
        alt='img'
        className='hidden md:block max-w-[424px] max-h-[315px] absolute -right-[10px] top-0 h-full w-auto object-contain pointer-events-none z-0'
      />

      {/* Form Container */}
      <div className='relative z-10 max-w-2xl min-h-[90vh] bg-white min-w-[80%] lg:min-w-[49.86%] shadow-lg px-[30px] lg:px-[49px] py-[30px] rounded-2xl '>
        {/* Logo */}
        <div className='flex justify-center mb-[70px]'>
          <img
            src={currentLang === 'ar' ? dealLinkArbicName : dealLinkEnglishName}
            alt='DealLink'
            className='h-10'
          />
        </div>
        <h2 className='text-center kumbh_sans_bold text-gray-800 mb-[15px]'>
          {t('Create Your New Password')}
        </h2>
        <form
          className='flex flex-col gap-[20px]'
          onSubmit={handleSubmit(handleResendPassword)}
        >
          {/* New Password */}
          <div className='relative'>
            <label className='block font-medium mb-1' htmlFor='password'>
              {t('Password')}
            </label>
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
                className='absolute right-3 top-[45px] cursor-pointer w-5 h-5'
              />
            ) : (
              <Eye
                onClick={() => setIsPasswordVisible(true)}
                className='absolute right-3 top-[45px] cursor-pointer w-5 h-5'
              />
            )}
            {errors.password && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className='relative'>
            <label className='block font-medium mb-1' htmlFor='confirmPassword'>
              {t('Confirm Password')}
            </label>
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
                className='absolute right-3 top-[45px] cursor-pointer w-5 h-5'
              />
            ) : (
              <Eye
                onClick={() => setIsConfirmPasswordVisible(true)}
                className='absolute right-3 top-[45px] cursor-pointer w-5 h-5'
              />
            )}
            {errors.confirmPass && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.confirmPass.message}
              </p>
            )}
          </div>

          <button
            type='submit'
            className='bg-gradient-to-r w-full poppins_normal_bold cursor-pointer from-orange-400 to-orange-500 text-white px-8 py-[19px] rounded-full mt-[20px] shadow hover:from-orange-500 hover:to-orange-600 transition'
          >
            {isPending ? (
              <>
                <ClipLoader size={16} color='#fff' className='mr-2' />
                Saving Password...
              </>
            ) : (
              t('Save Password')
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default NewPasswordCreationPage
