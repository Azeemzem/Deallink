import React from 'react'
import HeroSection from '../components/home/HeroSection'
import CommonCardSection from '@/global/Components/CommonCardSection'
import { Aboutus, Appstore, Googleapp, GreenIcon, MobileImg, MobileImgEng } from '@/global/images'
import HowItWorks from '../components/home/HowItsWorks'
import { useTranslation } from 'react-i18next'

const iconboxesData = [
    {
        img: GreenIcon,
        heading: 'Long-term partnerships with integrity.',
    },
    {
        img: GreenIcon,
        heading: 'Safe transactions & data protection.',
    },
    {
        img: GreenIcon,
        heading: 'Helping businesses and consumers thrive.',
    },
    {
        img: GreenIcon,
        heading: 'Always here when you need us.',
    }
];
const Home = () => {
    const { i18n } = useTranslation();
    const isArabic = i18n.language === "ar";
    return (
        <>
            <HeroSection />
            <CommonCardSection
                imageSrc={MobileImgEng}
                imageSrcarabic={MobileImg}
                imageOnLeft={false}
                // wholeClass="bg-[#fff] lg:pt-[77px] pt-[40px]"
                wholeClass={`bg-[#fff] lg:pt-[77px] pt-[40px] lg:px-0 px-2 ${isArabic ? 'lg:pb-[70px] pb-[40px]' : ''} `}
                imageClass=" max-h-[611px]"
                title="Are You a Business Owner? Join the DealLink Network"
                description="Become part of our network and showcase your offers to thousands of new customers."
                buttonText="Join Us Now"
                descriptionClass="mb-7"

            />
            <HowItWorks />
            <CommonCardSection
                imageSrc={MobileImgEng}
                imageSrcarabic={MobileImg}
                imageOnLeft={true}
                appImage={Appstore}
                googleImage={Googleapp}
                wholeClass=" lg:pt-[77px] pt-[40px] lg:pb-[77px] pb-[40px] lg:px-0 px-2"
                imageClass=" max-h-[611px]"
                title="Save More Today"
                description="Download the DealLink app now and start saving on your favorite services."
                buttonText="Download App"
                descriptionClass="mb-7"
            />
            <CommonCardSection
                imageSrc={Aboutus}
                imageSrcarabic={Aboutus}
                imageOnLeft={false}
                wholeClass="bg-[#fff] lg:!pt-[70px] !pt-[35px] lg:px-0 px-2"
                imageClass="h-full lg:h-[471px] !object-cover"
                title="About Us"
                description="Reach out to our support team anytime."
                description1='Our mission is to empower local businesses and consumers by creating seamless access to exclusive deals, built on trust, security, and simplicity.'
                descriptionClass1="font-[18px] leading-[1.6667] tracking-[0.016em] !text-[#111111]"
                descriptionClass="font-[18px] leading-[1.6667] tracking-[0.016em] !text-[#111111]"
                iconboxes={iconboxesData}
                iconboxesClass="!items-center"
                RegistrationDetails="Registration Details"
                registrationItems={[
                    { headingname: "Company No:", registrapara: "12345678" },
                    { headingname: "Trade License:", registrapara: "TL-987654" },
                ]}
            />


        </>
    )
}

export default Home