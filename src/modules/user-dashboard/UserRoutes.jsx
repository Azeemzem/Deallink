import CouponsPage from "@/modules/user-dashboard/pages/CouponsPage";
import EditCouponPage from "@/modules/user-dashboard/pages/EditCouponPage";
import EditOfferPage from "@/modules/user-dashboard/pages/EditOfferPage";
import PaymentsPage from "@/modules/user-dashboard/pages/PaymentsPage";
import Settings from "@/modules/user-dashboard/pages/Settings";
import UserDashboard from "@/auth/userSection/UserDashboard";
import UserOfferPage from "@/auth/userSection/UserOfferPage";

export const UserRoutes = [
    { index: true, element: <UserDashboard /> },
    { path: "userOfferPage", element: <UserOfferPage /> },
    { path: "edit-offer/:id", element: <EditOfferPage /> },
    { path: "edit-coupon/:id", element: <EditCouponPage /> },
    { path: "settings", element: <Settings /> },
    { path: "payments", element: <PaymentsPage /> },
    { path: "coupons", element: <CouponsPage /> },
];