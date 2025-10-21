import BannerALL from '@/global/Components/BannerALL'
import CommonCardSection from '@/global/Components/CommonCardSection'
import { oc, om } from '@/global/images'
import React from 'react'
import OurValues from '../components/OurValues'

const AboutUs = () => {
    return (
        <>
            <BannerALL
                breadcrumb="About Us"
                title="About DealLink"
                description="Connecting customers and businesses through trusted offers and quality services."
                bannerwholeclass=""
            />
            <CommonCardSection
                imageSrc={om}
                imageSrcarabic={om}
                imageOnLeft={false}
                wholeClass=" lg:!py-[70px] !py-[35px] lg:px-0 px-4 bg-[#ffffff]"
                imageClass=" !object-cover"
                title="Our Mission"
                description="At DealLink, our mission is to build a bridge between customers seeking quality and businesses striving for growth. We are committed to delivering an exceptional experience by carefully selecting every partner, ensuring access to the best services and trusted deals."
                descriptionClass="max-w-[526px]"

            />
            <OurValues />
            <CommonCardSection
                imageSrc={oc}
                imageSrcarabic={oc}
                imageOnLeft={true}
                wholeClass=" lg:!pt-[70px] !pt-[35px] lg:px-0 px-4 bg-[#ffffff]"
                imageClass=" !object-cover"
                title="Our Company"
                description="DealLink is registered under [Company Number / Trade License], operating in Jordan. Our platform follows all compliance requirements to ensure security and trust for both businesses and customers."
                descriptionClass=" max-w-[526px]"

            />

        </>
    )
}

export default AboutUs