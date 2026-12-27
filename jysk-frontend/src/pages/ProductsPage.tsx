
import React,{useState} from "react";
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
  {
    id: 4,
    name: "Диван Comfort",
    price: 7999,
    image:
      "https://cdn.taburetka.ua/19/do/1ocokp2j75m8ddufgtot8eh24d66n.webp",
    description: "Зручний диван для вітальні",
  },
  {
    id: 5,
    name: "Килим Cozy",
    price: 1999,
    image:
      "https://rugsx.eu/134841-large_default/suchasnij-kilim-cozy-8875-wood-stovbur-dereva-structural-dva-rivni-flisu-korichnevij.jpg",
    description: "М'який килим для вашого дому",
  },
  {
    id: 6,
    name: "Полиця Minimal",
    price: 1499,
    image:
      "https://cdn.27.ua/sc--media--prod/default/79/54/85/79548597-0204-4217-a1aa-fc826c27f0ae.jpg",
    description: "Сучасна полиця для зберігання речей",
  },
  {
    id: 7,
    name: "Ліжко Dream",
    price: 9999,
    image:
      "https://akordmebli.com.ua/cdn/shop/files/myake-lizhko-drim-1.jpg?v=1792584085",
    description: "Зручне ліжко для спальні",
  },
  {
    id: 8,
    name: "Комод Storage",
    price: 3499,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrXTjkKfv1yhHLXoTeNNil93lmAAUM-Uf-G6O3BUbdhw&s",
    description: "Практичний комод для зберігання речей",
  },
  {
    id: 9,
    name: "Стілець Relax",
    price: 1799,
    image:
      "https://richmangroup.com.ua/wp-content/uploads/2026/02/krislo-ostin-nizhky-buk-sharm-grej-4-optimized.jpg",
    description: "Зручний стілець для відпочинку",
  },
  {
    id: 10,
    name: "Тумба Side",
    price: 2299,
    image:
      "https://abvmebel.com.ua/image/cache/catalog/products/Komody/Tumba-prikrovatnaya-bez-ruchek-1-500x447.jpg",
    description: "Сучасна тумба для вашого дому",
  },
  {
    id: 11,
    name: "Шафа Wardrobe",
    price: 5999,
    image:
      "https://brw.kiev.ua/content/images/25/1200x1200l80mc0/shkaf-doros-torn-3dsp-3sh-shtanga-kannolo-29427780915411.webp",
    description: "Практична шафа для зберігання одягу",
  },
  {
    id: 12,
    name: "Лампа Light",
    price: 899,
    image:
      "https://cdn2.jysk.com/getimage/wd3.large/243690",
    description: "Стильна лампа для вашого дому",
  },
  {
    id: 13,
    name: "Кавовий столик Coffee",
    price: 2599,
    image:
      "https://maiimo.com/files/resized/products/kavovij-stolik-coffee-table_000.1800x1800w.jpg",
    description: "Мініатюрний кавовий столик для вітальні",
  },
  {
    id: 14,
    name: "Пуф Pouf",
    price: 1499,
    image:
      "https://content.rozetka.com.ua/goods/images/big/533053410.jpg",
    description: "Зручний пуф для відпочинку",
  },
  {
    id: 15,
    name: "Картина Art",
    price: 1999,
    image:
      "https://cdn3.jysk.com/getimage/wd3.large/262518",
    description: "Сучасна картина для декору вашого дому",
  },
  {
    id: 16,
    name: "Крісло Relax",
    price: 2999,
    image:
      "https://westmebli.com/_next/image?url=https%3A%2F%2Fcdn.meblemakarowski.pl%2F21182-large_default%2Ffotel-do-spania-milan-1-amerykanka-rozkladany-jednoosobowy-szary.jpg&w=1080&q=70",
    description: "Зручне крісло для відпочинку",
  }
];

const ProductsPage: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("favorites") || "[]"
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = (id: number) => {
    const next = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];

    setFavorites(next);
    localStorage.setItem("favorites", JSON.stringify(next));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">
        Каталог товарів
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="relative bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Сердечко */}
            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              aria-label="Додати або видалити з обраного"
              aria-pressed={favorites.includes(product.id)}
              className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow-sm cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill={favorites.includes(product.id) ? "#e53950" : "none"}
                stroke={favorites.includes(product.id) ? "#e53950" : "#333"}
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.8 8.7c0 4.2-5.1 8.1-8.8 11.1-3.7-3-8.8-6.9-8.8-11.1a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z" />
              </svg>
            </button>

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-44 sm:h-56 object-contain p-3"
            />

            <div className="p-4 space-y-2">
              <h2 className="text-lg font-bold text-slate-900">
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
                className="block text-center bg-[#009e9e] text-white py-2 rounded-lg font-semibold hover:bg-[#007a7a]"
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
