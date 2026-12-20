import React from "react";
import { Link, useParams } from "react-router-dom";

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200">
      <h1 className="text-2xl font-bold text-[#007a7a] mb-2">
        Картка товару #{id}
      </h1>
      <Link to="/products" className="text-[#009e9e] underline">
        Назад до каталогу
      </Link>
    </div>
  );
};

export default ProductDetailPage;