import React from "react";

const HomePage: React.FC = () => {
  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Головна</h1>

      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
        Ласкаво просимо на головну сторінку
       . Тут ви
        можете зручно переглядати актуальний асортимент, знаходити потрібні
        позиції, порівнювати ціни та характеристики, фільтрувати товари за{" "}
        <span className="font-semibold text-amber-600">категоріями</span> і
        відкривати{" "}
        <span className="font-semibold text-indigo-600">
          детальну картку кожного товару
        </span>{" "}
        перед оформленням замовлення.
      </p>

      одами між розділами через меню ліворуч.
     
    </div>
  );
};

export default HomePage;