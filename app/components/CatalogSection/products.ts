export type ProductType = "arabica" | "decaf";

export type ProductFilter = "all" | ProductType;

export type Product = {
  id: string;
  name: string;
  origin: string;
  weight: string;
  price: number;
  image: string;
  type: ProductType;
  badge?: "new" | "sale";
};

export const filters: { id: ProductFilter; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "arabica", label: "Арабика" },
  { id: "decaf", label: "Декаф" },
];

export const products: Product[] = [
  {
    id: "ethiopia",
    name: "Эфиопия Иргачеффе",
    origin: "Эфиопия",
    weight: "250 г",
    price: 890,
    badge: "new",
    image: "/catalog/ethiopia.jpg",
    type: "arabica",
  },
  {
    id: "colombia",
    name: "Колумбия Супремо",
    origin: "Колумбия",
    weight: "250 г",
    price: 750,
    image: "/catalog/colombia.jpg",
    type: "arabica",
  },
  {
    id: "brazil",
    name: "Бразилия Сантос",
    origin: "Бразилия",
    weight: "1 кг",
    price: 1290,
    image: "/catalog/brazil.jpg",
    type: "arabica",
  },
  {
    id: "kenya",
    name: "Кения AA",
    origin: "Кения",
    weight: "250 г",
    price: 920,
    badge: "sale",
    image: "/catalog/kenya.jpg",
    type: "arabica",
  },
  {
    id: "costa-rica",
    name: "Коста-Рика Тарразу",
    origin: "Коста-Рика",
    weight: "250 г",
    price: 840,
    image: "/catalog/costa-rica.jpg",
    type: "arabica",
  },
  {
    id: "guatemala",
    name: "Гватемала Антигуа",
    origin: "Гватемала",
    weight: "250 г",
    price: 810,
    image: "/catalog/guatemala.jpg",
    type: "arabica",
  },
  {
    id: "sumatra",
    name: "Индонезия Суматра",
    origin: "Индонезия",
    weight: "250 г",
    price: 780,
    image: "/catalog/sumatra.jpg",
    type: "arabica",
  },
  {
    id: "decaf",
    name: "Декаф Бразилия",
    origin: "Бразилия",
    weight: "250 г",
    price: 690,
    badge: "new",
    image: "/catalog/decaf.jpg",
    type: "decaf",
  },
];
