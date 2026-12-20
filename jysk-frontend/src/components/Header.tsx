import React, { useState } from "react";
import { Link } from "react-router-dom";

const TrioCodeMark: React.FC = () => (
  <span className="inline-flex items-center gap-2 shrink-0">
    <span className="inline-flex items-end gap-1 h-5" aria-hidden="true">
      <span className="w-1 h-3 rounded-full bg-[#009e9e]" />
      <span className="w-1 h-5 rounded-full bg-[#007a7a]" />
      <span className="w-1 h-4 rounded-full bg-[#00b3b3]" />
    </span>
    <span className="font-extrabold tracking-wide text-base text-[#007a7a]">
      TRIO-CODE
    </span>
  </span>
);

interface StoreHeaderProps {
  onMenuClick?: () => void;
  favoritesCount?: number;
  cartCount?: number;
}

const StoreHeader: React.FC<StoreHeaderProps> = ({
  onMenuClick,
  favoritesCount = 0,
  cartCount = 0,
}) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="h-7 bg-[#009e9e] text-white/95 text-xs flex items-center justify-between px-6">
        <span className="font-semibold tracking-wide">NORDY</span>
        <span>Безкоштовна доставка від 2500 ₴</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        <div className="flex items-center gap-5 shrink-0">
          <Link to="/" className="no-underline">
            <TrioCodeMark />
          </Link>

          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex items-center gap-2.5 px-2.5 py-2 rounded-md text-slate-800 hover:bg-slate-100 text-sm font-medium cursor-pointer"
          >
            <span className="flex flex-col gap-1 w-5" aria-hidden="true">
              <span className="h-0.5 w-full bg-slate-800 rounded" />
              <span className="h-0.5 w-full bg-slate-800 rounded" />
              <span className="h-0.5 w-full bg-slate-800 rounded" />
            </span>
            <span>Меню</span>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 max-w-xl flex items-center bg-[#f4f6f6] rounded-md px-4 h-11 border border-transparent focus-within:border-[#009e9e] focus-within:bg-white"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Пошук..."
            className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
          />
          <button
            type="submit"
            aria-label="Шукати"
            className="text-slate-700 hover:text-[#007a7a] pl-2 cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </form>

        <div className="flex items-center gap-6 shrink-0 text-xs text-slate-700">
          <Link
            to="/favorites"
            className="flex flex-col items-center gap-1 hover:text-[#007a7a] no-underline"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 20.5s-7-4.35-9.33-8.7C.9 8.4 3.2 5 6.8 5c2.05 0 3.4 1.05 4.2 2.2C11.8 6.05 13.15 5 15.2 5c3.6 0 5.9 3.4 4.13 6.8-2.33 4.35-9.33 8.7-9.33 8.7Z" />
            </svg>
            <span>Обране{favoritesCount > 0 ? ` (${favoritesCount})` : ""}</span>
          </Link>

          <Link
            to="/login"
            className="flex flex-col items-center gap-1 hover:text-[#007a7a] no-underline"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-3.3 3.6-5.5 8-5.5s8 2.2 8 5.5" />
            </svg>
            <span>Вхід</span>
          </Link>

          <Link
            to="/cart"
            className="flex flex-col items-center gap-1 hover:text-[#007a7a] no-underline"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L21 7H6" />
            </svg>
            <span>Кошик{cartCount > 0 ? ` (${cartCount})` : ""}</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default StoreHeader;