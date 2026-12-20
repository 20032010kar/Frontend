import React from "react";
import { Link } from "react-router-dom";

const ProductsPage: React.FC = () => {
  const demoIds = [1, 2, 3];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-bold text-slate-900">Каталог</h1>
          <span className="text-slate-400 text-lg">{demoIds.length}</span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="grid grid-cols-3 px-5 py-3 text-xs font-medium text-slate-500 border-b border-slate-200">
          <span>ID</span>
          <span>Назва</span>
          <span className="text-right">Дія</span>
        </div>

        {demoIds.map((id) => (
          <div
            key={id}
            className="grid grid-cols-3 items-center px-5 py-3.5 text-sm border-b last:border-b-0 border-slate-100"
          >
            <span className="text-slate-500">{id}</span>
            <span className="font-medium text-slate-900">Товар #{id}</span>
            <Link
              to={`/products/${id}`}
              className="text-right font-semibold text-[#009e9e] hover:underline"
            >
              Детальніше
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;