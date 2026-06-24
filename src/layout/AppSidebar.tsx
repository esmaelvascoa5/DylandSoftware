"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import { UserCircleIcon } from "../icons";

type NavItem = {
  name: string;
  path: string;
  icon: React.ReactNode;
};

const navItems: NavItem[] = [
  { name: "Inicio", path: "/", icon: <SidebarIcon name="home" /> },
  { name: "Documentos", path: "/documentos", icon: <SidebarIcon name="document" /> },
  { name: "Finanças", path: "/financas", icon: <SidebarIcon name="finance" /> },
  { name: "Cadastros", path: "/cadastros", icon: <SidebarIcon name="target" /> },
  { name: "Gestão de Stock", path: "/stock", icon: <SidebarIcon name="stock" /> },
  { name: "Turno", path: "/turno", icon: <SidebarIcon name="team" /> },
  { name: "Relatórios", path: "/relatorios", icon: <SidebarIcon name="report" /> },
];

function SidebarIcon({ name }: { name: string }) {
  const common = {
    className: "h-7 w-7",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "home") {
    return (
      <svg {...common}>
        <path d="M3 11.5 12 4l9 7.5" />
        <path d="M5.5 10.5V20h5v-5.2h3V20h5v-9.5" />
      </svg>
    );
  }

  if (name === "document") {
    return (
      <svg {...common}>
        <path d="M7 3.5h7l3 3V20.5H7z" />
        <path d="M14 3.5v4h4" />
        <path d="M9.5 11h5" />
        <path d="M9.5 14.5h5" />
        <path d="M9.5 18h3.5" />
      </svg>
    );
  }

  if (name === "finance") {
    return (
      <svg {...common}>
        <path d="M4 19.5h16" />
        <path d="M7 17v-4" />
        <path d="M12 17V8" />
        <path d="M17 17V5" />
        <path d="m5.5 12.5 4-4 3 2 5-6" />
      </svg>
    );
  }

  if (name === "user") {
    return (
      <svg {...common}>
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M4.5 20c.8-4 3.3-6 7.5-6s6.7 2 7.5 6" />
      </svg>
    );
  }

  if (name === "target") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="m16.5 7.5 3-3" />
        <path d="M19.5 4.5v3h-3" />
      </svg>
    );
  }

  if (name === "stock") {
    return (
      <svg {...common}>
        <path d="m12 3.5 7 3.8v7.4l-7 3.8-7-3.8V7.3z" />
        <path d="m5 7.3 7 3.8 7-3.8" />
        <path d="M12 11.1v7.4" />
        <path d="m16 5.7-7 3.8" />
      </svg>
    );
  }

  if (name === "team") {
    return (
      <svg {...common}>
        <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        <path d="M15.5 10.5a2.5 2.5 0 1 0 0-5" />
        <path d="M3.8 20c.6-4 2.3-6 5.2-6s4.6 2 5.2 6" />
        <path d="M14.5 14.2c2.6.2 4.2 2.1 4.7 5.8" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M7 3.5h10v17H7z" />
      <path d="M9.5 7h5" />
      <path d="M9.5 10.5h5" />
      <path d="M9.5 14h3" />
      <path d="M6 6H4.5v17H15" />
    </svg>
  );
}

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered, toggleMobileSidebar } = useSidebar();
  const pathname = usePathname();
  const isOpen = isExpanded || isHovered || isMobileOpen;

  return (
    <aside
      className={`fixed left-0 top-0 z-50 mt-16 flex h-screen flex-col overflow-hidden bg-[#2178df] text-white shadow-[12px_0_35px_rgba(30,88,165,0.18)] transition-all duration-300 ease-in-out lg:mt-0 ${
        isOpen ? "w-[290px]" : "w-[90px]"
      } ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Barra superior branca — alinhada com o AppHeader */}
      <div className="relative z-20 flex h-[72px] shrink-0 items-center border-b border-gray-200 bg-white px-4 dark:border-gray-800 dark:bg-white">
        <Link
          href="/"
          className={`flex w-full items-center gap-3 ${
            isOpen ? "justify-start" : "justify-center"
          }`}
        >
          <img
            src="/images/user/dyland.jpg"
            alt="Logo"
            className="h-12 w-12 shrink-0 object-contain"
          />
        </Link>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(113,213,255,0.58),transparent_34%),linear-gradient(165deg,#2d82e8_0%,#5fc3f3_45%,#1e66d4_100%)]" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-72 bg-[linear-gradient(160deg,transparent_20%,rgba(255,255,255,0.35)_48%,transparent_52%),linear-gradient(170deg,transparent_32%,rgba(167,235,255,0.28)_58%,transparent_62%)]" />
        <div className="relative flex h-full flex-col px-5 pb-6 pt-6">
        <nav className="relative z-10 flex-1">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => {
              const active = pathname === item.path;

              return (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    onClick={() => {
                      if (isMobileOpen) toggleMobileSidebar();
                    }}
                    className={`group flex h-12 items-center gap-4 rounded-l-2xl rounded-r-lg px-4 text-[17px] font-medium transition ${
                      active
                        ? "bg-white/25 text-white shadow-sm"
                        : "text-white/95 hover:bg-white/15"
                    } ${isOpen ? "justify-start" : "justify-center px-0"}`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center text-white">
                      {item.icon}
                    </span>
                    {isOpen && <span>{item.name}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          className={`relative z-10 mt-auto flex items-center gap-3 rounded-2xl text-white ${
            isOpen ? "justify-start" : "justify-center"
          }`}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-white/10">
            <UserCircleIcon className="h-8 w-8" />
          </span>
          {isOpen && (
            <div className="leading-tight">
              <p className="text-xl font-bold">admin</p>
              <p className="text-xs uppercase tracking-wide text-white/90">
                Administrador
              </p>
            </div>
          )}
        </div>
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
