import React from "react";
import { useTranslation } from "react-i18next";
import StepCard from "@/global/Components/StepCard";
import { howits1, howits2, howits3, bar1, bar2 } from "@/global/images";

const HowItWorks = () => {
    const { t, i18n } = useTranslation();

    if (i18n.language === "ar") {
        return null;
    }

    const steps = [
        {
            title: t("Sign Up & KYC"),
            description: t("Register your business and complete the required KYC to start creating offers."),
            bgClass: "bg-[#17642F1A]",
            imageSrc: howits1,
        },
        {
            title: t("Create Offers"),
            description: t("Add offer details, pricing options and redemption methods."),
            bgClass: "bg-orange-100",
            imageSrc: howits2,
        },
        {
            title: t("Track & Redeem"),
            description: t("Track redemptions, performance and process refunds securely via the admin portal."),
            bgClass: "bg-green-100",
            imageSrc: howits3,
        },
    ];

    return (
        <div className="pt-[50px] lg:pb-[100px] pb-[50px] bg-white">
            <div className="site-container mx-auto  lg:!px-0 !px-5">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold">{t("How It Works")}</h2>
                    <p className="text-gray-700 mt-2">
                        {t("A quick 3-step process that gets offers from merchants to customers.")}
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-5 justify-between items-center relative">
                    {steps.map((step, i) => (
                        <div className="relative" key={step.title}>
                            <StepCard {...step} />

                            {i === 0 && (
                                <img
                                    src={bar1}
                                    alt="Progress Bar"
                                    className="hidden lg:block absolute top-[30px] left-[80%] transform"
                                />
                            )}
                            {i === 1 && (
                                <img
                                    src={bar2}
                                    alt="Progress Bar"
                                    className="hidden lg:block absolute top-[30px] left-[80%] transform"
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
