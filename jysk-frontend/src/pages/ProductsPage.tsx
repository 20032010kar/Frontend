
import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Крісло Nordic",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=600",
    description: "Зручне сучасне крісло для дому",
  },
  {
    id: 2,
    name: "Стіл Scandinavian",
    price: 3999,
    image:
      "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600",
    description: "Мінімалістичний дерев'яний стіл",
  },
  {
    id: 3,
    name: "Світильник Modern",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    description: "Стильний світильник для інтер'єру",
  },
];

const ProductsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Каталог товарів
        </h1>
        <p className="mt-2 text-slate-500">
          Оберіть товари для вашого дому
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-shadow"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-5 space-y-3">
              <h2 className="text-xl font-bold text-slate-900">
                {product.name}
              </h2>

              <p className="text-sm text-slate-500">
                {product.description}
              </p>

              <p className="text-xl font-bold text-[#009e9e]">
                {product.price.toLocaleString("uk-UA")} грн
              </p>

              <Link
                to={`/products/${product.id}`}
                className="block text-center bg-[#009e9e] text-white py-3 rounded-lg font-semibold hover:bg-[#007a7a] transition-colors"
              >
                Детальніше
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
