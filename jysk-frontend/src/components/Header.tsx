import React from "react";
import { Link } from "react-router-dom";
import fox from "../assets/fox.jpg";

interface HeaderProps {
  onMenuToggle: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
}

const Header: React.FC<HeaderProps> = ({
  onMenuToggle,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}) => {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="h-8 w-full bg-[#00a99d]" />

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 no-underline">
            <img
              src={fox}
              alt="FJORD logo"
              className="w-10 h-10 rounded-full object-cover border border-amber-200 shadow-sm"
            />
            <span className="text-2xl font-bold tracking-wider text-[#007a7a]">
              FLORD
            </span>
          </Link>

          <button
            type="button"
            onClick={onMenuToggle}
            className="flex items-center gap-2 text-slate-800 hover:text-[#00a99d] transition"
          >
            <i className="bi bi-list text-3xl leading-none" />
            <span className="text-base hidden sm:inline">Меню</span>
          </button>
        </div>

        <form onSubmit={onSearchSubmit} className="flex-1 max-w-md mx-4">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Пошук..."
              className="w-full bg-slate-200/80 text-slate-700 placeholder-slate-500 rounded-md py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#00a99d]"
            />
            <button
              type="submit"
              aria-label="Пошук"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-700"
            >
              <i className="bi bi-search" />
            </button>
          </div>
        </form>

        <div className="flex items-center gap-5 sm:gap-7 text-slate-800">
          <Link
            to="/favorites"
            className="flex flex-col items-center hover:text-[#00a99d] transition"
          >
            <i className="bi bi-heart text-xl" />
            <span className="text-xs mt-0.5">Обране</span>
          </Link>




          <Link
            to="/login"
            className="flex flex-col items-center hover:text-[#00a99d] transition"
          >
            <i className="bi bi-person text-xl" />
            <span className="text-xs mt-0.5">Вхід</span>
          </Link>

          <Link
            to="/cart"
            className="flex flex-col items-center hover:text-[#00a99d] transition"
          >
            <i className="bi bi-cart2 text-xl" />
            <span className="text-xs mt-0.5">Кошик</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;