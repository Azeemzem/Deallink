import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from "react-router-dom";

const BannerALL = ({
    breadcrumb,
    title,
    description,
    bannerwholeclass = "",
}) => {
    const { i18n, t } = useTranslation();
    const [langCode, setLangCode] = useState(i18n.language);

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        setLangCode(i18n.language);
    }, [i18n.language]);

    return (
        <div
            className={`lg:pt-[68px] pt-[50px] lg:pb-[102px] pb-[50px] mx-[20px] rounded-[10px] ${bannerwholeclass}`}
        >
            <div className="mx-auto text-center ">
                <div className="mx-auto text-center">
                    <span className="inline-block text-[#252525] mb-[11px] border border-[#00000033] rounded-4xl pt-1 pb-1 px-[20px]">
                        <Link to="/" className="">
                            {t("Home")}
                        </Link>
                        {" - "}
                        <span className="font-bold">{t(breadcrumb)}</span>
                    </span>

                    <p className="lg:text-[50px] text-[36px] mb-[14px] font-bold text-[#000000] max-w-[780px] mx-auto leading-[120%]">
                        {t(title)}
                    </p>

                    <p className="text-[#000000] text-[18px] tracking-[0px] max-w-[770px] mx-auto">
                        {t(description)}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BannerALL;
