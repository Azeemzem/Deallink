import BannerALL from '@/global/Components/BannerALL'
import { Aboutus, access, boost, easy, no, secure } from '@/global/images';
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
const Contact = () => {
    return (
        <>
            <BannerALL
                breadcrumb="Contact Us"
                title="Contact Us"
                bannerwholeclass=""
            />


        </>
    )
}

export default Contact