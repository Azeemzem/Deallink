import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import UAEFlagImg from '@/assets/images/uaeFlag.png'
import UkFlagImg from '@/assets/images/ukFlag.png'
import { dealLinkLogo, dealLinkLogoArabic } from '@/global/images'
import CommonButton from '@/global/Components/CommonButton'
import { Link } from 'react-router-dom'

const Header = () => {
    const { i18n, t } = useTranslation()
    const [langCode, setLangCode] = useState(i18n.language)
    const [menuOpen, setMenuOpen] = useState(false)

    const handleLanguageChange = (code) => {
        i18n.changeLanguage(code)
        localStorage.setItem('langCode', code)
        setLangCode(code)
    }

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
    }, [i18n.language])

    const menuItems = [
        { label: t('Home'), to: '/' },
        { label: t('About Us'), to: '/about-us' },
        { label: t('Benifits'), to: '/benefits' },
        { label: t('Legal & Compliance'), to: '/legalcompliance' },
        { label: t('Contact'), to: '/contact' },
    ]

    return (
        <div className='lg:px-0 px-4 sticky top-5 z-50'>
            <header
                className={` site-container mx-auto m-5 !mb-10 bg-[#FDFCFF] lg:rounded-[60px] rounded-[20px] !p-4 shadow-[2px_2px_10px_2px_#00000012] ${menuOpen ? 'pb-6' : ''}`}
            >
                {/* Top header bar */}
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link to="/">
                            <img
                                src={langCode === 'ar' ? dealLinkLogoArabic : dealLinkLogo}
                                alt="Logo"
                                className="h-10 md:h-12"
                            />
                        </Link>
                    </div>


                    {/* Desktop menu */}
                    <nav className="hidden lg:block">
                        <ul className="flex space-x-6 text-[16px] font-medium text-[#252525]">
                            {menuItems.map(({ label, to }) => (
                                <li key={label}>
                                    <Link to={to} className="cursor-pointer">
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Desktop controls */}
                    <div className="hidden lg:flex items-center gap-4">
                        {/* Language toggle */}
                        <div className="relative inline-block w-16 h-7.5">
                            <input
                                type="checkbox"
                                id="langToggle"
                                checked={langCode === 'ar'}
                                onChange={() => handleLanguageChange(langCode === 'ar' ? 'en' : 'ar')}
                                className="hidden"
                            />
                            <label
                                htmlFor="langToggle"
                                className="flex items-center justify-between cursor-pointer w-full h-full bg-[#FFF9F533] rounded-full transition-colors pl-1 pr-2"
                                style={{ boxShadow: '0px 0px 1px 1px #1111111A inset' }}
                            >
                                <span className="flex justify-center items-center rounded-full transition-all">
                                    <img
                                        className="h-5 w-5"
                                        src={langCode === 'ar' ? UkFlagImg : UAEFlagImg}
                                        alt={langCode === 'ar' ? 'UAE Flag' : 'UK Flag'}
                                    />
                                </span>
                                <span className="text-sm pl-1">
                                    <span className="text-[13px] font-bold">{langCode === 'ar' ? 'EN' : 'AR'}</span>
                                </span>
                            </label>
                        </div>

                        {/* Download button */}
                        <CommonButton
                            label={t('Download App')}
                            className="bg-[#17642F] hover:bg-[#000]"
                        // onClick={() => alert('clicked!')}
                        />
                    </div>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden focus:outline-none"
                        aria-label="Toggle Menu"
                    >
                        <svg
                            className="w-8 h-8 text-gray-700"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            {menuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {menuOpen && (
                    <nav className="lg:hidden mt-4 pb-5">
                        <ul className="flex flex-col space-y-2 text-[#252525] font-medium">
                            {menuItems.map(({ label, to }) => (
                                <li key={label}>
                                    <Link to={to}
                                        onClick={() => setMenuOpen(false)}
                                        className="block py-2 hover:text-green-700 transition text-center cursor-pointer"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}

                            <li>
                                <div className="flex justify-center mt-4">
                                    <div className="relative inline-block w-16 h-7.5">
                                        <input
                                            type="checkbox"
                                            id="langToggleMobile"
                                            checked={langCode === 'ar'}
                                            onChange={() => handleLanguageChange(langCode === 'ar' ? 'en' : 'ar')}
                                            className="hidden"
                                        />
                                        <label
                                            htmlFor="langToggleMobile"
                                            className="flex items-center justify-between cursor-pointer w-full h-full bg-[#FFF9F533] rounded-full transition-colors pl-1 pr-2"
                                            style={{ boxShadow: '0px 0px 1px 1px #1111111A inset' }}
                                        >
                                            <span className="flex justify-center items-center rounded-full transition-all">
                                                <img
                                                    className="h-5 w-5"
                                                    src={langCode === 'ar' ? UkFlagImg : UAEFlagImg}
                                                    alt={langCode === 'ar' ? 'UAE Flag' : 'UK Flag'}
                                                />
                                            </span>
                                            <span className="text-sm pl-1">
                                                <span className="text-[13px] font-bold">{langCode === 'ar' ? 'EN' : 'AR'}</span>
                                            </span>
                                        </label>
                                    </div>
                                </div>
                            </li>

                            {/* Download button inside mobile menu */}
                            <li>
                                <CommonButton
                                    label={t('Download App')}
                                    className="w-full flex items-center justify-center bg-[#17642F] hover:bg-[#000] mt-4"
                                // onClick={() => {
                                //     setMenuOpen(false)
                                //     alert('clicked!')
                                // }}
                                />
                            </li>
                        </ul>
                    </nav>
                )}
            </header>
        </div>
    )
}

export default Header