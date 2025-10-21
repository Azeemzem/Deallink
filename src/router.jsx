import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";
import { AdminRoutes } from "./modules/admin-dashboard/AdminRoutes";
import { UserRoutes } from "./modules/user-dashboard/UserRoutes";
import WebMainLayout from "./modules/web/layouts/WebMainLayout";
import { WebRoutes } from "./modules/web/routes/WebRoutes";

const routes = [

    {
        path: "/",
        element: <WebMainLayout />,
        children: [...WebRoutes],
    },
    {
        path: "/admin/dashboard",
        element: <AdminLayout />,
        children: [...AdminRoutes],
    },
    {
        path: "/user/dashboard",
        element: <UserLayout />,
        children: [...UserRoutes],
    }
]

export default routes