import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import StepCard from "@/global/Components/StepCard";
import { howits1, howits2, howits3, bar1, bar2, ov3, ov2, ov1 } from "@/global/images";

const OurValues = () => {
    const { i18n, t } = useTranslation();
    const [langCode, setLangCode] = useState(i18n.language);

    const steps = [
        {
            title: t("Trust"),
            description: t("We build reliable partnerships with businesses and customers, guaranteeing transparency and security at every step."),
            bgClass: "bg-[#17642F1A]",
            imageSrc: ov1,
        },
        {
            title: t("Quality"),
            description: t("Every business and offer on DealLink is handpicked to meet the highest service standards."),
            bgClass: "bg-orange-100",
            imageSrc: ov2,
        },
        {
            title: t("Customer Focus"),
            description: t("We put our users first, designing an experience that makes saving and growing easier for everyone."),
            bgClass: "bg-green-100",
            imageSrc: ov3,
        },
    ];

    return (
        <div className="pt-[50px] lg:pb-[80px] pb-[50px] ">
            <div className="site-container mx-auto">
                <div className="text-center mb-12">
                    <h2 className="">{t("Our Values")}</h2>
                    {/* <p className="text-gray-700 mt-2">
                        {t("A quick 3-step process that gets offers from merchants to customers.")}
                    </p> */}
                </div>

                <div className="flex flex-col lg:flex-row gap-5 justify-between items-center relative">
                    {steps.map((step, i) => (
                        <div className="" key={step.title}>
                            <StepCard {...step} />

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OurValues;
