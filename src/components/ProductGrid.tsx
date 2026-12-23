import ProductCard from "./ProductCard";
import { ProductCardProps } from "@/types/product";

type ProductGridProps = {
  products: ProductCardProps[];
  layout?: "preview" | "full";
};

const previewItemClassName = (index: number) =>
  `${index >= 4 ? "hidden" : ""}
  ${index >= 3 ? "md:hidden xl:block" : ""}
  ${index >= 4 ? "xl:hidden" : ""}
  `;

const ProductGrid = ({ products, layout = "preview" }: ProductGridProps) => {
  const items = layout === "preview" ? products.slice(0, 4) : products;

  return (
    <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 xl:gap-10 justify-items-center">
      {items.map((item, index) => (
        <li
          key={String(item._id ?? item.id)}
          className={layout === "preview" ? previewItemClassName(index) : undefined}
        >
          <ProductCard {...item} />
        </li>
      ))}
    </ul>
  );
};

export default ProductGrid;