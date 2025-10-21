import BannerALL from '@/global/Components/BannerALL'
import CommonCardSection from '@/global/Components/CommonCardSection'
import {  access, ba, be, boost, Discover, easy, Easyto, fc, no, price, save, secure, Transparent } from '@/global/images';
import React from 'react'
const iconboxesData = [
    {
        img: no,
        heading: 'No Upfront Costs',
        paragraph: "Pay commission only on successful transactions.",

    },
    {
        img: access,
        heading: 'Access to a large customer base',
        paragraph: "showcase your products and services to thousands of engaged users",
    },
    {
        img: boost,
        heading: 'Boost your brand visibility',
        paragraph: "be part of a trusted platform featuring the best businesses in Jordan",
    },
    {
        img: easy,
        heading: 'Easy-to-Use Business Portal',
        paragraph: "Manage offers & track performance with ease.",
    },
    {
        img: secure,
        heading: 'Secure and fast payments',
        paragraph: "receive your funds quickly and safely after offers are redeemed",
    }
];
const iconboxesData2 = [
    {
        img: save,
        heading: 'Save Money',
        paragraph: "On high-quality services with exclusive discounts from top providers in Jordan",

    },
    {
        img: Discover,
        heading: 'Discover trusted businesses',
        paragraph: "All our partners are carefully selected to guarantee the best experience",
    },
    {
        img: Easyto,
        heading: 'Easy-to-use app',
        paragraph: "simple, bilingual interface available in Arabic and English",
    },
    {
        img: price,
        heading: 'Transparent Pricing',
        paragraph: "No hidden fees; what you see is what you pay.",
    },
    {
        img: Transparent,
        heading: 'Exclusive Deals',
        paragraph: "Enjoy special, time-limited offers available only on DealLink.",
    }
];
const Benefits = () => {
    return (
        <>
            <BannerALL
                breadcrumb="Benefits"
                title="Why Choose DealLink?"
                description="Discover the benefits for businesses and customers alike."
                bannerwholeclass=""
            />
            <CommonCardSection
                imageSrc={be}
                imageSrcarabic={ba}
                imageOnLeft={false}
                wholeClass="bg-[#fff] lg:!py-[70px] !py-[35px] lg:px-0 px-2"
                imageClass=" !object-cover"
                title="For Business"
                iconboxes={iconboxesData}
                iconboxesClass="!items-center bg-[#FFFFFF] p-5 shadow-lg rounded-[10px]"
                iconboxheadingclass=" font-medium font-[18px] mb-1 !text-[#000]"
                iconboxeswholeClass="!space-y-[14px] "
                containerClass="!items-start"

            />
            <CommonCardSection
                imageSrc={fc}
                imageSrcarabic={fc}
                imageOnLeft={false}
                wholeClass=" lg:!py-[70px] !py-[35px] lg:px-0 px-2 "
                imageClass=" !object-cover"
                title="For Customers"
                description="Discover the benefits for businesses and customers alike."
                iconboxes={iconboxesData2}
                iconboxesClass="!items-center bg-[#FFFFFF] p-5 shadow-lg rounded-[10px]"
                iconboxheadingclass=" font-medium font-[18px] mb-1 !text-[#000]"
                iconboxeswholeClass="!space-y-[14px] "
                containerClass="!items-start "
                descriptionClass="pb-2"

            />


        </>
    )
}

export default Benefits