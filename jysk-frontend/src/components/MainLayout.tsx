import React, { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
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
    `px-3 py-2.5 rounded-lg text-sm font-medium transition ${isActive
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

      <footer className="w-full bg-[#009e9e] text-white">
        <div className="max-w-7xl mx-auto px-6 py-10">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            <div>
              <h3 className="text-lg font-bold mb-4">
                FLORD
              </h3>

              <p className="text-sm">
                Меблі та товари для затишного дому.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-4">
                Каталог
              </h3>

              <div className="flex flex-col gap-2 text-sm">
                <Link to="/products" className="hover:underline">
                  Усі товари
                </Link>

                <Link to="/products" className="hover:underline">
                  Меблі
                </Link>

                <Link to="/products" className="hover:underline">
                  Освітлення
                </Link>

                <Link to="/products" className="hover:underline">
                  Декор
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">
                Навігація
              </h3>

              <div className="flex flex-col gap-2 text-sm">
                <Link to="/" className="hover:underline">
                  Головна
                </Link>

                <Link to="/products" className="hover:underline">
                  Каталог
                </Link>

                <Link to="/favorites" className="hover:underline">
                  Обране
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">
                Про магазин
              </h3>

              <p className="text-sm">
                FLORD — магазин меблів та товарів для дому.
              </p>
            </div>

          </div>

          <div className="mt-8 pt-4 border-t border-white/40 text-sm">
            © 2026 FLORD. Усі права захищені.
          </div>

        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
