import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from "react-router-dom";

const LegalCompliancecom = () => {
    const { i18n, t } = useTranslation();
    const [langCode, setLangCode] = useState(i18n.language);

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        setLangCode(i18n.language);
    }, [i18n.language]);

    return (
        <div className=" lg:pt-[68px] pt-[30px] rounded-[10px] bg-[#fff] lg:-mb-10 mb-0 " >
            <div className="site-container  mx-auto lg:!px-0 !px-5">
                <div className=" mb-7">
                    <h4 className="mb-[14px] text-[30px] font-bold text-[#000000] leading-[120%]">
                        {t("1. Privacy Policy")}
                    </h4>

                    <p className="text-[#000000] text-[18px] tracking-[0px] ">
                        {t("At DealLink, we value your privacy. We collect only the information necessary to provide our services and improve your experience. We never sell or share your personal data with unauthorized third parties. Your trust is important to us, and we use industry-standard safeguards to protect your data while ensuring it is only used responsibly and for your benefit.")}
                    </p>
                </div>
                <div className=" mb-7">
                    <h4 className="mb-[14px] text-[30px] font-bold text-[#000000] leading-[120%]">
                        {t("2. Terms & Conditions")}
                    </h4>

                    <p className="text-[#000000] text-[18px] tracking-[0px] ">
                        {t("By using DealLink, you agree to our terms, including rules for creating offers, redeeming deals, and ensuring fair use of the platform. Businesses and consumers must comply with all applicable laws and regulations. This helps us maintain a fair, transparent, and trustworthy environment where all users can benefit equally, and any misuse or violation may result in restrictions or further legal action.")}
                    </p>
                </div>
                <div className="">
                    <h4 className="mb-[14px] text-[30px] font-bold text-[#000000] leading-[120%]">
                        {t("3. Cookies Policy")}
                    </h4>

                    <p className="text-[#000000] text-[18px] tracking-[0px] ">
                        {t("DealLink uses cookies to improve your browsing experience, analyze usage, and personalize offers. You can manage or disable cookies at any time through your browser settings. Please note that disabling certain cookies may limit some features or affect the overall performance of our platform.")}
                    </p>
                </div>

            </div>
        </div>
    );
};

export default LegalCompliancecom;
