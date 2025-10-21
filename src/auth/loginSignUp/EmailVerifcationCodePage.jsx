import React, { useEffect } from 'react'
import loginLeft from '@/assets/images/loginLeft.png'
import loginRight from '@/assets/images/loginRight.png'
import dealLinkLogo from '@/assets/images/dealLinkLogo.png'
import UseDynamicNamespace from '../../components/useDynamicNamespace'
import { useTranslation } from 'react-i18next'
import OTPInput from 'react-otp-input'
import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { ResendOtp, VerifyOtpMutation } from '@/api/services/AuthServices'
import { useNavigate } from 'react-router-dom'
import dealLinkArbicName from '../../assets/svgs/dealLinkArbicName.svg'
import dealLinkEnglishName from '../../assets/svgs/dealLinkEnglishName.svg'
import toast from 'react-hot-toast'
import { ClipLoader } from 'react-spinners'
import i18n from '@/utils/i18n'

const EmailVerifcationCodePage = () => {
  const ns = UseDynamicNamespace()
  const currentLang = i18n.language
  const { t } = useTranslation([ns, 'static'])
  const [otp, setOtp] = useState('')
  const [timer, setTimer] = useState(59)
  const forgotId = localStorage.getItem('forgot-id')

  useEffect(() => {
    if (timer === 0) return
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [timer])
  const navigate = useNavigate()
  const { mutateAsync: VerifyMutation, isPending: VerifyPending } = useMutation(
    {
      mutationFn: VerifyOtpMutation,
      onSuccess: (response) => {
        navigate('/newPasswordCreationPage')
        localStorage.setItem('Reset-token', response.payload.resetToken)
      },
      onError: (response) => {
        toast.error(response.message)
      },
    }
  )
  const handleVerifyOtp = async (otp) => {
    try {
      await toast.promise(VerifyMutation({ otp, id: forgotId }), {
        loading: 'Verifying OTP...',
        success: 'OTP verified successfully!',
      })
    } catch (error) {
      console.error('OTP verification failed:', error)
    }
  }

  const { mutateAsync: RensendOtpMutation, isPending: ResendOtpPending } =
    useMutation({
      mutationFn: ResendOtp,
      onSuccess: () => {},
      onError: (response) => {
        toast.error(response.message)
      },
    })

  const handleResendOtp = async () => {
    try {
      await toast.promise(RensendOtpMutation(forgotId), {
        loading: 'Sending Again...',
        success: 'OTP Resended successfully!',
      })
    } catch (error) {}
  }

  return (
    <div className='relative min-h-screen overflow-hidden  md:px-[49px]  py-[29px] bg-gray-50 flex items-center justify-center '>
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
        <h2 className='text-center kumbh_sans_bold text-gray-800 mb-[20px]'>
          {t('Please check Your email')}
        </h2>
        <p className='text-center Inter_normal text-[#252525] mb-[10px]'>
          {t("We've just sent a password reset email to your inbox.")}
        </p>
        <div className='flex flex-col'>
          <div className='flex-1'>
            <p className='text-center kumbh_sans_normal_bold text-[#252525] mb-[25px]'>
              {t('Enter your verification code')}
            </p>
            <div className=' flex justify-center'>
              <OTPInput
                value={otp}
                onChange={setOtp}
                numInputs={4}
                inputStyle={{
                  width: '50px',
                  height: '50px',
                  margin: '0 5px',
                  fontSize: '20px',
                  borderRadius: '8px',
                  border: '1px solid #ccc',
                  textAlign: 'center',
                }}
                renderInput={(props) => <input {...props} />}
                shouldAutoFocus
              />
            </div>
          </div>

          <button
            onClick={() => handleVerifyOtp(otp)}
            disabled={timer === 0}
            className={`bg-gradient-to-r w-full text-[20px] poppins_normal_bold text-white px-8 py-[19px] rounded-full mt-[40px] mb-7 shadow transition
    ${
      timer === 0
        ? 'cursor-not-allowed from-gray-400 to-gray-500'
        : 'cursor-pointer from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600'
    }
  `}
          >
            {VerifyPending ? (
              <>
                <ClipLoader
                  size={20}
                  color='#fff'
                  className='mr-2 inline-block'
                />
                {t('Verifying...')}
              </>
            ) : timer > 0 ? (
              <>
                <span className='text-[22px]'> {t('Verify')} </span> ({timer})
              </>
            ) : (
              t('Verify')
            )}
          </button>

          {timer === 0 && (
            <button
              type='button'
              onClick={() => {
                setTimer(59)
                handleResendOtp()
              }}
              className='mt-4 underline text-orange-500 text-[16px] hover:text-orange-600 cursor-pointer'
            >
              {t('Resend OTP')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default EmailVerifcationCodePage
