import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-slate-100">
      <h1 className="text-4xl font-bold text-emerald-800">404</h1>
      <p className="text-slate-600">Сторінку не знайдено</p>
      <Link to="/" className="px-4 py-2 rounded bg-emerald-700 text-white">
        На головну
      </Link>
    </div>
  );
};

export default NotFoundPage;