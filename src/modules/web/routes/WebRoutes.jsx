import AboutUs from "@/modules/web/pages/AboutUs";
import Benefits from "@/modules/web/pages/Benefits";
import Contact from "@/modules/web/pages/Contact";
import Home from "@/modules/web/pages/Home";
import LegalCompliance from "@/modules/web/pages/LegalCompliance";

export const WebRoutes = [
    { index: true, element: <Home /> },
    { path: "/about-us", element: <AboutUs /> },
    { path: "/benefits", element: <Benefits /> },
    { path: "/contact", element: <Contact /> },
    { path: "/legalcompliance", element: <LegalCompliance /> },
];
