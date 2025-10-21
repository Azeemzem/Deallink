import React, { useContext, useState } from 'react'
import loginLeft from '@/assets/images/loginLeft.png'
import loginRight from '@/assets/images/loginRight.png'
import dealLinkLogo from '@/assets/images/dealLinkLogo.png'
import UseDynamicNamespace from '../../components/useDynamicNamespace'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { SignUpMutation } from '@/api/services/AuthServices'
import toast from 'react-hot-toast'
import dealLinkArbicName from '../../assets/svgs/dealLinkArbicName.svg'
import dealLinkEnglishName from '../../assets/svgs/dealLinkEnglishName.svg'
import { useNavigate } from 'react-router-dom'
import ClipLoader from 'react-spinners/ClipLoader'
import { Eye, EyeOff } from 'lucide-react'
import i18n from '@/utils/i18n'
const SignUp = () => {
  const ns = UseDynamicNamespace()
  const { t } = useTranslation([ns, 'static'])
  const navigate = useNavigate()
  const currentLang = i18n.language
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+[\]{};':"\\|,.<>/?]).{6,}$/

  const schema = z
    .object({
      name: z.string().min(1, 'Business Name is required'),
      firstName: z.string().min(1, 'First Name is required'),
      lastName: z.string().min(1, 'Last Name is required'),
      email: z.string().email('Invalid Email'),
      password: z
        .string()
        .min(6, 'Password should be at least 6 characters')
        .regex(
          passwordRegex,
          'Password must contain at least one uppercase letter, one number, and one special character'
        ),
      confirmPass: z
        .string()
        .min(6, 'Password should be at least 6 characters'),
      number: z
        .string()
        .trim()
        .regex(
          /^\d{9,}$/,
          'Phone number must be at least 9 digits and only numbers'
        ),
    })
    .refine((data) => data.password === data.confirmPass, {
      message: 'Passwords do not match',
      path: ['confirmPass'],
    })

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    criteriaMode: 'firstError',
  })

  const { mutateAsync, isPending } = useMutation({
    mutationFn: SignUpMutation,
    onSuccess: () => {
      navigate('/login')
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })

  const handleFormSubmit = async (data) => {
    const lng = localStorage.getItem('i18nextLng') || 'en'
    let language

    if (lng.startsWith('en')) {
      language = 'ENGLISH'
    } else if (lng.startsWith('ar')) {
      language = 'ARABIC'
    } else {
      language = 'ENGLISH'
    }

    const role_id = 2
    const finalPayload = {
      ...data,
      role_id,
      language,
    }
    try {
      await toast.promise(mutateAsync(finalPayload), {
        loading: 'Signing Up...',
        success: 'Signup Successfully!',
      })
    } catch (error) {
      console.error('Signup Error:', error)
    }
  }

  const [ispassword, setIsPassword] = useState(true)
  const togglePassword = () => {
    setIsPassword((a) => !a)
  }

  const [isConfirmPassword, setIsConfirmPassword] = useState(true)
  const toggleConfirmPassword = () => {
    setIsConfirmPassword((b) => !b)
  }

  return (
    <div className='relative min-h-screen overflow-hidden  md:px-[49px]  py-[29px] bg-gray-50 flex items-center justify-center '>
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
        <div className='flex justify-center mb-[5px]'>
          <img
            src={currentLang === 'ar' ? dealLinkArbicName : dealLinkEnglishName}
            alt='DealLink'
            className='h-10'
          />
        </div>

        <h2 className='text-center kumbh_sans_bold text-gray-800 mb-[15px]'>
          {t('Create your Account')}
        </h2>

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className='flex flex-col gap-[15px]'
        >
          <div>
            <label className='block kumbh_sans_sami_bold  text-[#323232]'>
              {t('Business Name')}
            </label>
            <input
              type='text'
              {...register('name', { required: true })}
              placeholder='e.g., Glow Beauty Salon'
              className='w-full mt-[14px] px-4 py-[7px] Inter_normal border rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400'
            />
            {errors.name && (
              <span style={{ color: 'red', fontSize: '12px' }}>
                {errors.name.message}
              </span>
            )}
          </div>

          <div className='flex flex-col md:flex-row gap-[15px]'>
            <div className='flex-1'>
              <label className='block kumbh_sans_sami_bold  text-[#323232]'>
                {t("Owner's First Name")}
              </label>
              <input
                type='text'
                {...register('firstName', { required: true })}
                placeholder='Enter your first name'
                className='w-full mt-1 px-4 Inter_normal py-[7px] border rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400'
              />
              {errors.firstName && (
                <sapn style={{ color: 'red', fontSize: '12px' }}>
                  {errors.firstName.message}
                </sapn>
              )}
            </div>
            <div className='flex-1'>
              <label className='block kumbh_sans_sami_bold  text-[#323232]'>
                {t("Owner's Last Name")}
              </label>
              <input
                type='text'
                {...register('lastName', { required: true })}
                placeholder='Enter your last name'
                className='w-full mt-1 px-4 Inter_normal py-[7px] border rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400'
              />
              {errors.lastName && (
                <span style={{ color: 'red', fontSize: '12px' }}>
                  {errors.lastName.message}
                </span>
              )}
            </div>
          </div>

          <div className='flex flex-col md:flex-row gap-[15px]'>
            <div className='flex-1'>
              <label className='block kumbh_sans_sami_bold  text-[#323232]'>
                {t('Email Address')}
              </label>
              <input
                type='email'
                {...register('email', { required: true })}
                placeholder='Enter your email address'
                className='w-full mt-1 px-4 Inter_normal py-[7px] border rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400'
              />
              {errors.email && (
                <span style={{ color: 'red', fontSize: '12px' }}>
                  {errors.email.message}
                </span>
              )}
            </div>
            <div className='flex-1'>
              <label className='block kumbh_sans_sami_bold  text-[#323232]'>
                {t('Phone Number')}
              </label>
              <div className='flex items-center rounded-[25px] border border-input bg-background px-4 mt-1 py-[6px]'>
                <span className='text-gray-500 pr-3 border-r border-gray-300'>
                  +92
                </span>
                <input
                  type='tel'
                  {...register('number', { required: true })}
                  id='phoneNumber'
                  placeholder='3001234567'
                  className='w-full px-3 Inter_normal bg-white outline-none '
                />
              </div>
              {errors.number && (
                <span style={{ color: 'red', fontSize: '12px' }}>
                  {errors.number.message}
                </span>
              )}
            </div>
          </div>

          <div className='flex flex-col md:flex-row gap-[15px]'>
            <div className='flex-1 relative'>
              <label className='block kumbh_sans_sami_bold  text-[#323232]'>
                {t('Password')}
              </label>
              <input
                type={`${ispassword ? 'password' : 'text'}`}
                {...register('password', { required: true })}
                placeholder='********'
                autoComplete='current-password'
                className='w-full mt-1 px-4 pr-9 Inter_normal py-[7px] border rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400'
              />
              {ispassword ? (
                <EyeOff
                  onClick={togglePassword}
                  className='w-5 h-5 cursor-pointer absolute right-3 top-[34px]'
                />
              ) : (
                <Eye
                  onClick={togglePassword}
                  className='w-5 h-5  cursor-pointer absolute right-3 top-[34px]'
                />
              )}
              {errors.password && (
                <span style={{ color: 'red', fontSize: '12px' }}>
                  {errors.password.message}
                </span>
              )}
            </div>
            <div className='flex-1 relative'>
              <label className='block kumbh_sans_sami_bold  text-[#323232]'>
                {t('Confirm Password')}
              </label>
              <input
                type={`${isConfirmPassword ? 'password' : 'text'}`}
                {...register('confirmPass', { required: true })}
                placeholder='********'
                autoComplete='current-password'
                className='w-full mt-1 px-4 pr-9 Inter_normal py-[7px] border rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400'
              />
              {isConfirmPassword ? (
                <EyeOff
                  onClick={toggleConfirmPassword}
                  className=' w-5 h-5 cursor-pointer absolute right-3 top-[34px]'
                />
              ) : (
                <Eye
                  onClick={toggleConfirmPassword}
                  className='w-5 h-5 cursor-pointer absolute right-3 top-[34px]'
                />
              )}
              {errors.password && (
                <span style={{ color: 'red', fontSize: '12px' }}>
                  {errors.password.message}
                </span>
              )}
              {errors.confirmPass && (
                <span style={{ color: 'red', fontSize: '12px' }}>
                  {errors.confirmPass.message}
                </span>
              )}
            </div>
          </div>

          {/* Terms and Buttons */}
          <div className='flex items-center mt-[2px]'>
            <input
              type='checkbox'
              id='terms'
              className='mx-2 w-4 h-4 text-orange-600'
            />
            <label
              htmlFor='terms'
              className='text-sm Inter_normal_bold text-gray-700'
            >
              {t('I agree to DealLink')}
              <a
                href='/privacy-policy'
                className='text-orange-400 mx-2 underline'
              >
                {t('Terms & Conditions')}
              </a>
            </label>
          </div>

          <div className='flex justify-between items-center mt-[5px] gap-[16px]'>
            <button
              type='button'
              className='bg-[#2525251A] text-[#252525] px-6 py-[10px] rounded-full cursor-not-allowed'
            >
              {t('Back')}
            </button>
            <button
              type='submit'
              disabled={isPending}
              className='bg-gradient-to-r flex-1 poppins_normal_bold cursor-pointer from-orange-400 to-orange-500 text-white px-8 py-[10px] rounded-full shadow hover:from-orange-500 hover:to-orange-600 transition'
            >
              {isPending ? (
                <>
                  <ClipLoader size={16} color='#fff' className='mr-2' />
                  Saving...
                </>
              ) : (
                'Save & Continue'
              )}
            </button>
          </div>

          <p className='text-sm text-center text-gray-600 mt-[2px]'>
            {t('If you are already a member, please')}
            <a href='/login' className='text-orange-400 mx-2 underline'>
              {t('Login')}
            </a>
          </p>
        </form>
      </div>
    </div>
  )
}

export default SignUp
