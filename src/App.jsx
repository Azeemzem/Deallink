import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RequireRole from "./protection/RequireRole";

import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";
import WebMainLayout from "./modules/web/layouts/WebMainLayout";

import { AdminRoutes } from "./modules/admin-dashboard/AdminRoutes";
import { UserRoutes } from "./modules/user-dashboard/UserRoutes";
import { WebRoutes } from "./modules/web/routes/WebRoutes";

import NotFoundPage from "./components/NotFoundPage";
import FallbackLoader from "./components/Loader/FallbackLoader";

const Login = lazy(() => import("./auth/loginSignUp/Login"));
const SignUp = lazy(() => import("./auth/loginSignUp/SignUp"));
const ForgotPassword = lazy(() => import("./auth/loginSignUp/ForgotPassword"));
const NewPasswordCreationPage = lazy(() => import("./auth/loginSignUp/NewPasswordCreationPage"));
const EmailVerifcationCodePage = lazy(() => import("./auth/loginSignUp/EmailVerifcationCodePage"));
const PrivacyPolicy = lazy(() => import("./auth/loginSignUp/Privacypolicy"));

const App = () => {
  return (
    <div>
      <Suspense fallback={<FallbackLoader />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/newPasswordCreationPage" element={<NewPasswordCreationPage />} />
          <Route path="/emailVerifcationCodePage" element={<EmailVerifcationCodePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* Web Main Routes (No Role Restriction) */}
          <Route path="/" element={<WebMainLayout />}>
            {WebRoutes.map((route, i) => (
              <Route key={i} {...route} />
            ))}
          </Route>
          {/* element={<RequireRole allowedRole={1} />} */}
          {/* Admin Routes - wrapped inside RequireRole */}
          <Route >
            <Route path="/admin" element={<AdminLayout />}>
              {AdminRoutes.map((route, i) => (
                <Route key={i} {...route} />
              ))}
            </Route>
          </Route>
          {/* element={<RequireRole allowedRole={2} />} */}
          {/* User Routes - wrapped inside RequireRole */}
          <Route >
            <Route path="/user" element={<UserLayout />}>
              {UserRoutes.map((route, i) => (
                <Route key={i} {...route} />
              ))}
            </Route>
          </Route>

          {/* 404 Not Found */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;
