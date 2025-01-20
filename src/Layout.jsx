import React from "react";
import Sidebar from "@/components/Sidebar";
import { Outlet } from "react-router-dom";
import Breadcrumb from "./components/Breadcrumb";
import Chatbot from "./components/Chatbot";

function Layout() {
  return (
    <>
      <Sidebar />
      <div className="relative z-0 ml-64 p-4 bg-[#F1F5F9] min-h-dvh">
        <Breadcrumb />
        <Outlet />
      </div>
    </>
  );
}

export default Layout;
