import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CommonButton from '@/global/Components/CommonButton';

const ContactSupport = () => {
    const { i18n, t } = useTranslation();
    const [langCode, setLangCode] = useState(i18n.language);

    const handleLanguageChange = (code) => {
        i18n.changeLanguage(code);
        localStorage.setItem('langCode', code);
        setLangCode(code);
    };

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted");
    };

    return (
        <div className="bg-[#fff] flex items-center justify-center lg:py-20 py-10">
            <div className="bg-[#F8FFFA] site-container lg:mx-auto mx-4 rounded-[20px] flex flex-col md:flex-row items-center  lg:!px-[75px] !px-4 lg:!py-[50px] !py-8 lg:gap-[50px] gap-6  border border-[#F5F5F5] ">
                <div className="w-full md:w-1/2 ">
                    <h2 className=" text-black mb-4">{t("We’re here to help.")}</h2>
                    <p className="text-gray-700 mb-6">
                        {t("Have a question or need assistance? Send us a message and our support team will get back to you shortly.")}
                    </p>

                    <div className="flex items-center space-x-3 mt-4">
                        <div className="bg-[#FE7D1317] p-3 rounded-full">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-5 h-5 text-[#FE7D13]"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5A2.25 2.25 0 012.25 17.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.913l-7.5 4.5a2.25 2.25 0 01-2.31 0l-7.5-4.5A2.25 2.25 0 012.25 6.993V6.75"
                                />
                            </svg>
                        </div>
                        <div className="text-sm">
                            <strong>{t("Email:")}</strong>{' '}
                            <a
                                href="mailto:Support@DealLinkapp.com"
                                className="text-[#252525]"
                            >
                                Support@DealLinkapp.com
                            </a>
                        </div>

                    </div>
                </div>

                <div className="w-full md:w-1/2 ">
                    <div className="bg-[#FFFFFF] lg:p-7 p-4 pb-7.5  rounded-[20px] border-[#A9A9A91A] border">
                        <p className="text-[20px] font-bold text-[#252525] mb-6.5 text-center">
                            {t("Reach out to our support team anytime.")}
                        </p>
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <div className="flex flex-col md:flex-row md:space-x-4">
                                <div className="flex-1">
                                    <label className="text-sm font-medium text-[#252525]">{t("Full Name")}</label>
                                    <input
                                        type="text"
                                        placeholder={t("Hayley Marshall")}
                                        className="mt-1 w-full p-3 border rounded-full focus:outline-none"
                                    />
                                </div>
                                <div className="flex-1 mt-4 md:mt-0">
                                    <label className="text-sm font-medium text-[#252525]">{t("Email Address")}</label>
                                    <input
                                        type="email"
                                        placeholder="support@company.com"
                                        className="mt-1 w-full p-3 border rounded-full focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-[#252525]">{t("Message")}</label>
                                <textarea
                                    placeholder={t("Type here..")}
                                    rows="4"
                                    className="mt-1 w-full p-3 border rounded-2xl focus:outline-none"
                                ></textarea>
                            </div>

                            <CommonButton
                                label={t("Submit")}
                                className="w-full flex justify-center  mt-2 bg-orange-500 hover:bg-[#000] text-white  font-bold rounded-full transition-all duration-300"
                            />
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactSupport;
