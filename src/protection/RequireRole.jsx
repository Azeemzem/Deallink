import { Navigate, Outlet } from "react-router-dom";
import { useUserStore } from "@/store/useUserStore";

const RequireRole = ({ allowedRole }) => {
  const { user, _hasHydrated } = useUserStore();

  if (!_hasHydrated) return null;

  if (!user || user?.user?.role_id !== allowedRole) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default RequireRole;