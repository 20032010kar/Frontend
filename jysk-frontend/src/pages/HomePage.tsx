import React from "react";
import { Link } from "react-router-dom";
import newYearImg from "../assets/new year.jpg";
import furnitureImg from "../assets/furniture.jpg";

const HomePage: React.FC = () => {
  return (
    <div className="w-full space-y-10 pb-10">
      <section className="relative w-full overflow-hidden rounded-2xl bg-slate-900 text-white shadow-md min-h-85 flex items-center justify-center text-center">
        <img
          src={newYearImg}
          alt="FLORD зимовий розпродаж"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 py-12 flex flex-col items-center space-y-4">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30">
            Зимовий розпродаж
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            Затишок у кожному домі зі знижкою до 60%
          </h1>

          <p className="text-slate-100 text-sm sm:text-base leading-relaxed max-w-xl">
            Обирайте меблі, декор та техніку для комфорту в{" "}
            <span className="font-bold text-amber-300">FLORD</span>. Стильно,
            зручно та з швидкою доставкою.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/products"
              className="px-5 py-2.5 rounded-lg bg-[#00a99d] hover:bg-[#008f85] text-white font-semibold transition"
            >
              Перейти в каталог
            </Link>
            <Link
              to="/products?category=laptops"
              className="px-5 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold border border-white/25 transition"
            >
              Дивитись акції
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <img
          src={furnitureImg}
          alt="Меблі та затишок FLORD"
          className="w-full h-72 sm:h-96 object-cover object-center rounded-2xl"
        />

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 pt-2">
          Про нас
        </h2>

        <p className="text-slate-600 leading-relaxed">
          У магазині <span className="font-semibold text-[#007a7a]">FLORD</span>{" "}
          ми робимо все можливе, щоб ваш дім став не лише комфортним, а й
          стильним. Ми віримо, що кожен простір заслуговує на теплу атмосферу,
          де кожна деталь має своє місце та значення.
        </p>

        <p className="text-slate-600 leading-relaxed">
          У нашому каталозі ви можете обрати та купити меблі, декор і техніку
          від перевірених виробників — від затишних диванів і столиків до
          сучасних гаджетів. Зручна навігація, фільтри за категоріями та
          швидка доставка допомагають знайти потрібне без зайвого клопоту.
        </p>

        <p className="text-slate-600 leading-relaxed">
          Наша команда підтримує вас на кожному етапі покупки, щоб кожне
          замовлення приносило радість і гармонію у ваш дім.
        </p>
      </section>
    </div>
  );
};

export default HomePage;