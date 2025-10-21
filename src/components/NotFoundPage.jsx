import CommonButton from '@/global/Components/CommonButton';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';


const NotFoundPage = () => {
  const { i18n, t } = useTranslation();
  const [langCode, setLangCode] = useState(i18n.language);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    setLangCode(i18n.language);
  }, [i18n.language]);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
      <h1 className=" ">
        {t("404")}
      </h1>
      <p className=" text-[#000000] mb-4">
        {t("Oops! The page you're looking for doesn't exist.")}
      </p>

      <CommonButton
        label={t("Home")}
        className="w-full md:w-auto bg-[#FE7D13] px-8 mx-auto md:mx-0 my-2 hover:bg-[#000] flex justify-center md:inline-flex"
        onClick={() => navigate('/')}
      />
    </div>
  );
};

export default NotFoundPage;
