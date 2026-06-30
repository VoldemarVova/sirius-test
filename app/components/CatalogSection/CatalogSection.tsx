"use client";

import { memo, useMemo, useState } from "react";
import {
  filters,
  products,
  type ProductFilter,
} from "./products";
import "./catalog-section.css";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("ru-RU").format(price);

const CatalogSection = memo(() => {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>("all");

  const filteredProducts = useMemo(
    () =>
      activeFilter === "all"
        ? products
        : products.filter((product) => product.type === activeFilter),
    [activeFilter],
  );

  return (
    <section className="catalog" aria-labelledby="catalog-title">
      <div className="catalog__container">
        <header className="catalog__header">
          <div>
            <p className="catalog__eyebrow">Aurora Coffee</p>
            <h2 id="catalog-title" className="catalog__title">
              Свежая обжарка
            </h2>
            <p className="catalog__subtitle">
              Отборные зёрна со всего мира — доставляем в течение 48 часов после
              обжарки.
            </p>
          </div>

          <nav className="catalog__filters" aria-label="Фильтры каталога">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  className={`catalog__filter${isActive ? " catalog__filter--active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                </button>
              );
            })}
          </nav>
        </header>

        <ul className="catalog__grid">
          {filteredProducts.map((product) => (
            <li key={product.id}>
              <article className="catalog-card">
                <div className="catalog-card__media">
                  <img
                    className="catalog-card__image"
                    src={product.image}
                    alt={product.name}
                    width={600}
                    height={450}
                    loading="lazy"
                  />
                  {product.badge && (
                    <span
                      className={`catalog-card__badge catalog-card__badge--${product.badge}`}
                    >
                      {product.badge === "new" ? "Новинка" : "Скидка"}
                    </span>
                  )}
                </div>

                <div className="catalog-card__body">
                  <span className="catalog-card__origin">{product.origin}</span>
                  <h3 className="catalog-card__name">{product.name}</h3>
                  <div className="catalog-card__meta">
                    <span className="catalog-card__weight">
                      {product.weight}
                    </span>
                    <span className="catalog-card__price">
                      {formatPrice(product.price)}{" "}
                      <span className="catalog-card__price-currency">₽</span>
                    </span>
                  </div>
                </div>

                <div className="catalog-card__footer">
                  <button type="button" className="catalog-card__button">
                    В корзину
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

CatalogSection.displayName = "CatalogSection";

export default CatalogSection;
