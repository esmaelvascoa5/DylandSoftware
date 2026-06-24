"use client";
import NotificationDropdown from "@/components/header/NotificationDropdown";
import UserDropdown from "@/components/header/UserDropdown";
import { useSidebar } from "@/context/SidebarContext";
import { Menu, X } from "lucide-react";
import React from "react";

const AppHeader: React.FC = () => {
  const { isMobileOpen, toggleMobileSidebar } = useSidebar();

  return (
    <header className="sticky top-0 z-99999 flex h-[72px] w-full shrink-0 items-center border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-white">
      <div className="flex h-full w-full items-center justify-between gap-3 px-3 sm:px-5 lg:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            aria-label={isMobileOpen ? "Fechar menu" : "Abrir menu"}
            onClick={toggleMobileSidebar}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:bg-gray-50 lg:hidden"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div className="flex min-w-0 items-center justify-end gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
           <NotificationDropdown /> 
            {/* <!-- Notification Menu Area --> */}
          </div>
          {/* <!-- User Area --> */}
          <UserDropdown /> 
    
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
