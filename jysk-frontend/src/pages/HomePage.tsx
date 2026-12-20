import React from "react";
import { Link } from "react-router-dom";

const HomePage: React.FC = () => {
  return (
    <div className="space-y-4 max-w-2xl">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Головна</h1>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-[#007a7a]">
          <span className="w-2 h-2 rounded-full bg-[#009e9e]" />
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <span className="w-2 h-2 rounded-full bg-indigo-500" />
          NORDY
        </span>
      </div>

      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
        Ласкаво просимо на головну сторінку{" "}
        <span className="font-semibold text-[#007a7a]">NORDY</span>. Тут ви
        можете зручно переглядати каталог товарів, порівнювати позиції,
        фільтрувати їх за{" "}
        <span className="font-semibold text-amber-600">категоріями</span> та
        відкривати{" "}
        <span className="font-semibold text-indigo-600">
          детальну картку кожного товару
        </span>{" "}
        з характеристиками й описом.
      </p>

      <div className="pt-1">
        <Link
          to="/products"
          className="text-sm font-semibold text-[#007a7a] hover:text-[#005f5f] underline underline-offset-4"
        >
          Перейти до каталогу →
        </Link>
      </div>
    </div>
  );
};

export default HomePage;