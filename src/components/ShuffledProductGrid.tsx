"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { ProductCardProps } from "@/types/product";
import { shuffleArray } from "@/utils/shuffleArray";

type ShuffledProductGridProps = {
  products: ProductCardProps[];
  limit?: number;
  /** preview — до 4 карточек с адаптивным скрытием; full — весь список */
  layout?: "preview" | "full";
};

const getVisibleSlice = (products: ProductCardProps[], limit: number) =>
  products.slice(0, limit);

const previewItemClassName = (index: number) =>
  `${index >= 4 ? "hidden" : ""}
            ${index >= 3 ? "md:hidden xl:block" : ""}
            ${index >= 4 ? "xl:hidden" : ""}
            `;

const ShuffledProductGrid = ({
  products,
  limit,
  layout = "preview",
}: ShuffledProductGridProps) => {
  const effectiveLimit =
    limit ?? (layout === "full" ? products.length : 4);

  const [items, setItems] = useState(() =>
    getVisibleSlice(products, effectiveLimit)
  );

  useEffect(() => {
    setItems(getVisibleSlice(shuffleArray(products), effectiveLimit));
  }, [products, effectiveLimit]);

  return (
    <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 xl:gap-10 justify-items-center">
      {items.map((item, index) => (
        <li
          key={String(item._id ?? item.id)}
          className={
            layout === "preview" ? previewItemClassName(index) : undefined
          }
        >
          <ProductCard {...item} />
        </li>
      ))}
    </ul>
  );
};

export default ShuffledProductGrid;