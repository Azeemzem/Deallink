import BannerALL from '@/global/Components/BannerALL'
import React from 'react'
import LegalCompliancecom from '../components/LegalCompliancecom'

const LegalCompliance = () => {
    return (
        <>
            <BannerALL
                breadcrumb="Legal & Compliance"
                title="Legal & Compliance"
                description="Your privacy and security are our priority"
                bannerwholeclass=""
            />
            <LegalCompliancecom />

        </>
    )
}

export default LegalCompliance