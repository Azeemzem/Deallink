import React from 'react'
import loginLeft from '@/assets/images/loginLeft.png'
import loginRight from '@/assets/images/loginRight.png'
import { useTranslation } from 'react-i18next'
import UseDynamicNamespace from '../../components/useDynamicNamespace'
import i18n from '@/utils/i18n'
import dealLinkArbicName from '../../assets/svgs/dealLinkArbicName.svg'
import dealLinkEnglishName from '../../assets/svgs/dealLinkEnglishName.svg'

const PrivacyPolicy = () => {
  const ns = UseDynamicNamespace()
  const { t } = useTranslation([ns, 'static'])
  const currentLang = i18n.language

  return (
    <div className='relative min-h-screen overflow-hidden md:px-[49px] py-[29px] bg-gray-50 flex items-center justify-center'>
      {/* Decorative Images */}
      <img
        src={loginLeft}
        alt='Decor Left'
        className='hidden md:block max-w-[424px] max-h-[315px] absolute -left-[10px] bottom-0 h-full object-contain pointer-events-none z-0'
      />
      <img
        src={loginRight}
        alt='Decor Right'
        className='hidden md:block max-w-[424px] max-h-[315px] absolute -right-[10px] top-0 h-full w-auto object-contain pointer-events-none z-0'
      />

      {/* Content Box */}
      <div className='relative z-10 max-w-2xl min-h-[80vh] bg-white w-[90%] lg:w-[50%] shadow-lg px-[30px] lg:px-[49px] py-[30px] rounded-2xl'>
        {/* Logo */}
        <div className='flex justify-center mb-5'>
          <img
            src={currentLang === 'ar' ? dealLinkArbicName : dealLinkEnglishName}
            alt='DealLink'
            className='h-10'
          />
        </div>

        <h2 className='text-center text-2xl font-bold text-gray-800 mb-6'>
          {t('Privacy Policy')}
        </h2>

        <div className='space-y-5 text-gray-700 leading-relaxed'>
          <p>
            {t('At')} <span className='font-semibold'> {t('DealLink,')}</span>{' '}
            {t(
              'we respect your privacy and are committed to protecting your personal information.'
            )}
          </p>

          <section>
            <h3 className='font-semibold text-gray-900'>
              1. {t('Camera Access')}{' '}
            </h3>
            <p>
              {t(
                'Our app may request access to your device’s camera solely for the purpose of allowing you to take and upload a profile photo.'
              )}
            </p>
          </section>

          <section>
            <h3 className='font-semibold text-gray-900'>
              2. {t('Use of Photos')}{' '}
            </h3>
            <p>
              {t(
                'Uploaded photos are used only within the app to personalize your profile. They are not used for any other purpose.'
              )}
            </p>
          </section>

          <section>
            <h3 className='font-semibold text-gray-900'>
              3. {t('Data Sharing')}{' '}
            </h3>
            <p>
              {t(
                'We do not sell, rent, or share your photos or personal data with third parties.'
              )}
            </p>
          </section>

          <section>
            <h3 className='font-semibold text-gray-900'>
              4. {t('Your Control')}{' '}
            </h3>
            <p>
              {t(
                'You may update, change, or remove your profile photo at any time from within the app.'
              )}
            </p>
          </section>

          <section>
            <h3 className='font-semibold text-gray-900'>
              5. {t('Contact Us')}
            </h3>
            <p>
              {t(
                'If you have any questions or concerns about this Privacy Policy, please contact us at: '
              )}

              <a
                href='mailto:deallink2025@gmail.com'
                className='text-green-600 underline'
              >
                deallink2025@gmail.com
              </a>
            </p>
          </section>
        </div>

        <p className='text-sm text-center text-gray-600 mt-6'>
          <a href='/login' className='text-orange-500 font-medium underline'>
            {t('Go to Login Page')}
          </a>
        </p>
      </div>
    </div>
  )
}

export default PrivacyPolicy
