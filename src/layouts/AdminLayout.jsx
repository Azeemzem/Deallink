// layouts/AdminLayout.tsx
import Sidebar from "@/components/Sidebar";
import React from "react";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex h-screen">
      <Sidebar role="admin" />
      <div className="flex-1 overflow-y-auto bg-gray-50 px-[15px]">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
