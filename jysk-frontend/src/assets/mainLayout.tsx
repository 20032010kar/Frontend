import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const TrioCodeLogo: React.FC = () => {
  return (
    <span className="inline-flex items-center gap-2 shrink-0">
      <span className="inline-flex items-end gap-1 h-5" aria-hidden="true">
        <span className="w-1 h-3 rounded-full bg-[#009999]" />
        <span className="w-1 h-5 rounded-full bg-[#007a7a]" />
        <span className="w-1 h-4 rounded-full bg-[#00b3b3]" />
      </span>
      <span className="font-extrabold tracking-wide text-base text-[#007a7a]">
        TRIO-CODE
      </span>
    </span>
  );
};

const navLinkClass = ({ isActive }: { isActive: boolean }) => {
  if (isActive) {
    return "px-3.5 py-2.5 rounded-md bg-white/20 text-white font-semibold no-underline";
  } else {
    return "px-3.5 py-2.5 rounded-md text-white/90 hover:bg-white/10 no-underline";
  }
};

const MainLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-[#f4f6f6] text-slate-800">
      <aside className="w-64 shrink-0 bg-[#009e9e] text-white p-5 flex flex-col gap-6">
        <div className="bg-white rounded-md px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-sm">
          <TrioCodeLogo />
          <NavLink
            to="/"
            end
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 no-underline shrink-0"
          >
            На сайт
          </NavLink>
        </div>

        <nav className="flex flex-col gap-1.5 text-[15px]">
          <NavLink to="/" end className={navLinkClass}>
            Головна
          </NavLink>

          <NavLink to="/products" className={navLinkClass}>
            Каталог
          </NavLink>
        </nav>
      </aside>

      <main className="flex-1 bg-[#f4f6f6] p-8">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;