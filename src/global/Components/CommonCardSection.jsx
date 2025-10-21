import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CommonButton from './CommonButton';

const CommonCardSection = ({
    imageSrc,
    imageSrcarabic,
    imageOnLeft = true,
    title,
    description,
    description1,
    buttonText,
    onButtonClick,
    iconboxes = [],
    containerClass = '',
    imageWrapperClass = '',
    imageClass = '',
    contentWrapperClass = '',
    titleClass = '',
    descriptionClass = '',
    descriptionClass1 = '',
    buttonWrapperClass = '',
    buttonClass = '',
    wholeClass = '',
    iconboximgclass = "",
    iconboxparagraphclass = "",
    iconboxheadingclass = "",
    iconboxesClass = "",
    iconboxeswholeClass = "",
    googleImage = '',
    googleImagearabic = '',
    appImage = '',
    appImagearabic = '',
    storeImageWrapperClass = '',
    googlePlayClass = '',
    appStoreClass = '',

    RegistrationDetails = '',
    RegistrationDetailsClass = '',
    registrationItems = []
}) => {
    const { i18n, t } = useTranslation();
    const [langCode, setLangCode] = useState(i18n.language);

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        setLangCode(i18n.language);
    }, [i18n.language]);

    return (
        <div className={`${wholeClass}`}>
            <div className={`flex flex-col md:flex-row items-center justify-between lg:gap-[50px] gap-8 site-container mx-auto ${!imageSrc ? 'justify-center' : ''} ${containerClass}`}>
                {imageSrc && (
                    <div className={`lg:w-[49%] w-[100%]  lg:sticky lg:top-[10px] ${imageOnLeft ? 'order-1' : 'order-0'} ${imageWrapperClass}`}>
                        <img
                            src={langCode === 'ar' ? imageSrcarabic : imageSrc}
                            alt="Card"
                            className={`rounded-[20px] object-contain ${imageClass}`}
                        />
                    </div>
                )}

                <div className={`lg:w-[51%] w-[100%]  ${contentWrapperClass}`}>
                    {title && (
                        <h3 className={`text-[#111111] mb-4 ${titleClass}`}>
                            {t(title)}
                        </h3>
                    )}

                    {description && (
                        <p className={`text-[#252525] ${descriptionClass}`}>
                            {t(description)}
                        </p>
                    )}
                    {description1 && (
                        <p className={`text-[#252525] ${descriptionClass1}`}>
                            {t(description1)}
                        </p>
                    )}

                    {/* Icon boxes list */}
                    {iconboxes.length > 0 && (
                        <ul className={`iconbox-list space-y-2 mt-4  ${iconboxeswholeClass}`}>
                            {iconboxes.map((box, idx) => (
                                <li key={idx} className={`flex items-start gap-3 ${iconboxesClass}`}>
                                    <img className={`${iconboximgclass}`} src={box.img} alt="" />
                                    <div>
                                        <p className={`text-[#111111CC] ${iconboxheadingclass}`}>
                                            {t(box.heading)}
                                        </p>
                                        <p className={`text-[#111111CC] ${iconboxparagraphclass}`}>
                                            {t(box.paragraph)}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}

                    {buttonText && (
                        <div className={buttonWrapperClass}>
                            <CommonButton
                                label={t(buttonText)}
                                onClick={onButtonClick}
                                className={`bg-[#17642F] w-full md:w-auto mx-auto md:mx-0  hover:bg-[#000] flex justify-center md:inline-flex ${buttonClass}`}

                            />
                        </div>
                    )}

                    {(googleImage || appImage) && (
                        <div className={`flex gap-4 justify-center md:justify-start mt-6 ${storeImageWrapperClass}`}>
                            {googleImage && (
                                <img
                                    src={langCode === 'ar' ? googleImagearabic || googleImage : googleImage}
                                    alt="Get it on Google Play"
                                    className={`lg:h-[45px] h-[40px] opacity-50 ${googlePlayClass}`}
                                />
                            )}
                            {appImage && (
                                <img
                                    src={langCode === 'ar' ? appImagearabic || appImage : appImage}
                                    alt="Download on the App Store"
                                    className={`lg:h-[45px] h-[40px] opacity-50 ${appStoreClass}`}
                                />
                            )}
                        </div>
                    )}

                    {RegistrationDetails && (
                        <div className={RegistrationDetailsClass}>
                            <p className={`text-[#000] font-semibold text-[17px] mt-4 `}>
                                {t(RegistrationDetails)}
                            </p>
                            <div>
                                <ul className='flex flex-col lg:flex-row lg:gap-6 gap-1 mt-1' >
                                    {registrationItems.length > 0 && registrationItems.map((item, index) => (
                                        (item.headingname || item.registrapara) && (
                                            <li className='flex  text-[#111111CC]' key={index}>
                                                {item.headingname && <p className='font-medium '>{t(item.headingname)} </p>}
                                                {item.registrapara && <p className='ml-0.5'>{t(item.registrapara)}</p>}
                                            </li>
                                        )
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CommonCardSection;
