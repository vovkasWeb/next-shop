"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { ProductCardProps } from "@/types/product";
import { shuffleArray } from "@/utils/shuffleArray";

type ShuffledProductGridProps = {
  products: ProductCardProps[];
  limit?: number;
};

const getVisibleSlice = (products: ProductCardProps[], limit: number) =>
  products.slice(0, limit);

const ShuffledProductGrid = ({
  products,
  limit = 4,
}: ShuffledProductGridProps) => {
  const [items, setItems] = useState(() => getVisibleSlice(products, limit));

  useEffect(() => {
    setItems(getVisibleSlice(shuffleArray(products), limit));
  }, [products, limit]);

  return (
    <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 xl:gap-10 justify-items-center">
      {items.map((item, index) => (
        <li
          key={String(item._id ?? item.id)}
          className={`${index >= 4 ? "hidden" : ""}
            ${index >= 3 ? "md:hidden xl:block" : ""}
            ${index >= 4 ? "xl:hidden" : ""}
            `}
        >
          <ProductCard {...item} />
        </li>
      ))}
    </ul>
  );
};

export default ShuffledProductGrid;