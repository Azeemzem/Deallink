// src/components/AppWithTranslation.jsx
import React, { useState, useEffect } from "react";
import i18n from "../utils/i18n";
// import { App } from "../App";
import { AppContextProvider } from "../context/AppContext";
import FallbackLoader from "./Loader/FallbackLoader";
import App from "@/App";

const AppWithTranslation = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const langCode = localStorage.getItem("langCode") || i18n.language || "en";
    i18n.changeLanguage(langCode).then(() => {
      document.body.dir = langCode === "ar" ? "rtl" : "ltr";
      setReady(true);
    });
  }, []);

  if (!ready) {
    return;
    <div>
      <FallbackLoader />
    </div>;
  }

  return (
    <AppContextProvider>
      <App />
    </AppContextProvider>
  );
};

export default AppWithTranslation;
