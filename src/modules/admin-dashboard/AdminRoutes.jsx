// import AdminDashboard from "@/pages/adminSection/AdminDashboard";
import AdminOfferPage from "@/modules/admin-dashboard/pages/AdminOfferPage";
import AdminCatgeoryPage from "@/modules/admin-dashboard/pages/AdminCatgeoryPage";
import EditCouponPage from "@/modules/user-dashboard/pages/EditCouponPage";
import EditCategoryPage from "@/modules/admin-dashboard/pages/EditCategoryPage";
import EditUserPage from "@/modules/user-dashboard/pages/EditUserPage";
import Users from "@/modules/admin-dashboard/pages/Users";
import Settings from "@/modules/user-dashboard/pages/Settings";
import PaymentsPage from "@/modules/user-dashboard/pages/PaymentsPage";
import CouponsPage from "@/modules/user-dashboard/pages/CouponsPage";
import AdminDashboard from "@/modules/admin-dashboard/pages/AdminDashboard";

export const AdminRoutes = [
    { index: true, element: <AdminDashboard /> },
    { path: "offerPage", element: <AdminOfferPage /> },
    { path: "adminCategory", element: <AdminCatgeoryPage /> },
    { path: "edit-coupon/:id", element: <EditCouponPage /> },
    { path: "adminCategory/:id", element: <EditCategoryPage /> },
    { path: "users/:id", element: <EditUserPage /> },
    { path: "users", element: <Users /> },
    { path: "settings", element: <Settings /> },
    { path: "payments", element: <PaymentsPage /> },
    { path: "coupons", element: <CouponsPage /> },
];

