import CommonButton from '@/global/Components/CommonButton'
import { dealLinkLogo, dealLinkLogoArabic, instagramfill, linkedinfill, twitter } from '@/global/images'
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const Footer = () => {
    const { i18n, t } = useTranslation()
    const [langCode, setLangCode] = useState(i18n.language)

    const handleLanguageChange = (code) => {
        i18n.changeLanguage(code)
        localStorage.setItem('langCode', code)
        setLangCode(code)
    }

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
    }, [i18n.language])

    console.log(langCode);
    return (
        <div className='bg-[#ffffff] '>
            <div className='lg:px-0 px-4'>
                <div className='bg-[#17642F] lg:!px-[50px] !px-5 rounded-[20px] lg:!py-[53px] !py-9 site-container mx-auto flex flex-col md:flex-row justify-between items-center relative  z-10 '>
                    <div className='max-w-[568px] text-[#FFFFFF]'>
                        <h2 >{t("Are You a Business Owner? Join the DealLink Network")}</h2>
                        <p className='mt-3 text-[18px] leading-[150%] max-w-[544px] tracking-[0.288px]'> {t("Become part of our network and showcase your offers to thousands of new customers")}</p>
                    </div>
                    <CommonButton
                        label={t("Join Us Now")}
                        className="bg-[#ffffff] hover:bg-[#000] !text-[#252525] hover:!text-[#ffffff] lg:mt-0 mt-5"
                        onClick={() => alert('clicked!')}
                    />

                </div>
            </div>
            <div className='bg-[#111111] text-[#fff] pt-[202px] lg:pb-[60px] pb-[30px] -mt-[160px] '>
                <div className='site-container mx-auto lg:!px-2.5 !px-5'>
                    <div className="flex flex-col lg:flex-row justify-between">

                        <div>
                            <Link to="/">
                                <img
                                    className="mb-6"
                                    src={langCode === 'ar' ? dealLinkLogoArabic : dealLinkLogo}
                                    alt="Logo"
                                />
                            </Link>
                            <div className='max-w-[192px]'>
                                {t("Connecting businesses & consumers securely.")}
                            </div>
                        </div>
                        <div className="">
                            <p className='text-[20px] font-bold mb-4.5'>{t("Legal & Compliance")}</p>
                            <ul className="space-y-2">
                                <li><a href="#" className="">{t("Privacy Policy")}</a></li>
                                <li><a href="#" className="">{t("Terms & Conditions")}</a></li>
                                <li><a href="#" className="">{t("Cookie Consent")}</a></li>
                                <li><a href="#" className="">{t("KYC Requirements")}</a></li>
                            </ul>
                        </div>
                        <div className="">
                            <p className='text-[20px] font-bold mb-4.5'>{t("Quick Links")}</p>
                            <ul className="space-y-2">
                                <li><a href="#" className="">{t("How It Works")}</a></li>
                                <li><a href="/login" className="">{t("Business Sign-Up")}</a></li>
                                <li><a href="#" className="">{t("Download")}</a></li>
                            </ul>
                        </div>
                        <div>
                            <p className='text-[20px] font-bold mb-4.5'>{t("Follow Us")}</p>
                            <ul className="flex space-x-4">
                                <li>
                                    <a href="#" className="bg-[#fff] w-[50px] h-[50px] inline-flex items-center justify-center rounded-full">
                                        <img className='w-6 h-6' src={twitter} alt="Twitter" />
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="bg-[#fff] w-[50px] h-[50px] inline-flex items-center justify-center rounded-full">
                                        <img className='w-6 h-6' src={instagramfill} alt="Instagram" />
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="bg-[#fff] w-[50px] h-[50px] inline-flex items-center justify-center rounded-full">
                                        <img className='w-6 h-6' src={linkedinfill} alt="LinkedIn" />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className='text-center px-5  bg-[#FFFFFF05] border border-[#292929] lg:rounded-full rounded-2xl py-4.5 mt-8'>
                        {t("DealsConnect Ltd. — Registered in [Country]. Company No: 000000. Contact for compliance and KYC queries.")}
                    </div>
                </div>

            </div>
            <div className='text-center py-5 '>
                {t("© 2025 DealsConnect. All rights reserved.")}
            </div>
        </div>
    )
}

export default Footer