import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";

const MainLayout: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products");
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2.5 rounded-lg text-sm font-medium transition ${
      isActive
        ? "bg-white/20 text-white font-semibold"
        : "text-teal-50 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#f4f6f6] text-slate-800">
      <Header
        onMenuToggle={() => setMenuOpen((prev) => !prev)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      <div className="flex-1 flex w-full min-h-0">
        {menuOpen && (
          <aside className="w-56 shrink-0 bg-[#009999] text-white p-4 flex flex-col gap-2">
            <NavLink to="/" end className={linkClass}>
              Головна
            </NavLink>
            <NavLink to="/products" className={linkClass}>
              Каталог
            </NavLink>
          </aside>
        )}

        <main className="flex-1 min-w-0 w-full">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;