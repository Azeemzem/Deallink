import React from 'react'
import loginLeft from '@/assets/images/loginLeft.png'
import loginRight from '@/assets/images/loginRight.png'
import dealLinkLogo from '@/assets/images/dealLinkLogo.png'
import UseDynamicNamespace from '../../components/useDynamicNamespace'
import { useTranslation } from 'react-i18next'
import { useMutation } from '@tanstack/react-query'
import { ForgotMutation } from '@/api/services/AuthServices'
import { useNavigate } from 'react-router-dom'
import dealLinkArbicName from '../../assets/svgs/dealLinkArbicName.svg'
import dealLinkEnglishName from '../../assets/svgs/dealLinkEnglishName.svg'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ClipLoader } from 'react-spinners'
import i18n from '@/utils/i18n'

const ForgotPassword = () => {
  const currentLang = i18n.language
  const schema = z.object({
    email: z.string().email('Please enter a valid email'),
  })
  const navigate = useNavigate()
  const { mutateAsync, isPending } = useMutation({
    mutationFn: ForgotMutation,
    onSuccess: (response) => {
      navigate('/emailVerifcationCodePage')
      localStorage.setItem('forgot-id', response.payload.id)
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  })

  const onForgotSubmit = async (data) => {
    try {
      await toast.promise(mutateAsync(data), {
        loading: 'Sedning OTP...',
        success: 'OTP Sended Successfully',
      })
    } catch (error) {}
  }

  const ns = UseDynamicNamespace()
  const { t } = useTranslation([ns, 'static'])
  return (
    <div className='relative min-h-screen overflow-hidden  md:px-[49px]  py-[29px] bg-gray-50 flex items-center justify-center '>
      <img
        src={loginLeft}
        alt='Decor Left'
        className='hidden md:block max-w-[424px] max-h-[300px] absolute -left-[10px] bottom-0 h-full  object-contain pointer-events-none z-0'
      />
      <img
        src={loginRight}
        alt='img'
        className='hidden md:block max-w-[424px] max-h-[315px] absolute -right-[10px] top-0 h-full w-auto object-contain pointer-events-none z-0'
      />

      <div className='relative z-10 m-auto  bg-white  shadow-lg lg:w-[700px] w-full px-6 py-14 rounded-2xl '>
        {/* Logo */}
        <div className='flex justify-center mb-[50px]'>
          <img
            src={currentLang === 'ar' ? dealLinkArbicName : dealLinkEnglishName}
            alt='DealLink'
            className='h-10'
          />
        </div>
        <h2 className='text-center kumbh_sans_bold text-gray-800 mb-[15px]'>
          {t('Forgot Password')}
        </h2>
        <p className='text-center Inter_bold text-[20px] text-gray-800 mb-[15px]'>
          {t(
            'Enter your registered login email below to get your unique link to reset the password.'
          )}
        </p>
        <form
          className='flex flex-col gap-[20px]'
          onSubmit={handleSubmit(onForgotSubmit)}
        >
          <div className='flex-1'>
            <label className='block text-sm kumbh_sans_sami_bold text-gray-700'>
              {t('Email Address')}
            </label>
            <input
              type='email'
              {...register('email', { required: true })}
              placeholder={t('Enter your email address')}
              className='w-full mt-2 mb-3 px-4 py-[14px] Inter_normal border rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400'
            />
            {errors.email && (
              <div style={{ color: 'red' }}>{errors.email.message}</div>
            )}
          </div>

          <button
            type='submit'
            className='bg-gradient-to-r w-full poppins_normal_bold cursor-pointer from-orange-400 to-orange-500 text-white px-8 py-[16px] rounded-full shadow hover:from-orange-500 hover:to-orange-600 transition'
          >
            {isPending ? (
              <>
                <ClipLoader size={16} color='#fff' className='mr-2' />
                Submitting...
              </>
            ) : (
              t('Submit')
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default ForgotPassword
