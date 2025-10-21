import CommonButton from "@/global/Components/CommonButton";
import { Appstore, Googleapp, hero, heroa } from "@/global/images";
import React, { useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';


const HeroSection = () => {
    const { i18n, t } = useTranslation();
    const [langCode, setLangCode] = useState(i18n.language);
    const navigate = useNavigate();


    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        setLangCode(i18n.language);
    }, [i18n.language]);

    return (
        <div className="relative ">
            <div className="flex flex-col lg:flex-row items-center  justify-between mx-auto site-container min-h-[625px] md:!px-2 !px-5">

                <div className="w-full lg:w-1/2 lg:pr-10 ">
                    <h1 className="text-[#000] mb-4 lg:w-[458px] w-full text-start ">
                        {t("DealLink… A Win-Win Deal")}
                    </h1>
                    <p className="text-[#555] text-[16px] mb-6">

                        {t("Discover the best offers and exclusive discounts on a wide range of services and products in Jordan. DealLink connects you with top local businesses to help you save while ensuring you get the best service.")}
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap md:gap-4 gap-0 lg:mb-8 mb-4 justify-center  lg:justify-start md:justify-start">
                        <CommonButton
                            label={t("Business Portal")}
                            className="w-full md:w-auto bg-[#FE7D13] mx-auto md:mx-0 my-2 hover:bg-[#000] flex justify-center md:inline-flex"
                            onClick={() => navigate('/login')}
                        />


                        <CommonButton
                            label={t("Admin Panel")}
                            className="w-full md:w-auto bg-[#17642F] mx-auto md:mx-0 my-2 hover:bg-[#000] flex justify-center md:inline-flex"
                            onClick={() => navigate('/login')}
                        />


                    </div>

                    <div className="flex  gap-2 justify-center md:justify-start opacity-50  ">
                        <img className="lg:h-[58px] h-[40px] object-contain" src={Googleapp} alt="Get it on Google Play" />
                        <img className="lg:h-[58px] h-[40px] object-contain" src={Appstore} alt="Download on the App Store" />
                    </div>
                </div>

                <div
                    className={`lg:absolute md:static top-auto bottom-0 w-full lg:w-1/2 lg:m-0 mt-10 ${langCode === 'ar' ? 'left-0' : 'right-0'}`}>
                    <img
                        className={`block object-contain ${langCode === 'ar' ? 'md:mr-auto' : 'md:ml-auto'}`}
                        src={langCode === 'ar' ? heroa : hero}
                        alt="Hero"
                    />
                </div>

            </div>
        </div>
    );
};

export default HeroSection;
