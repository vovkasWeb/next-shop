import type { ProductCardProps } from "@/types/product";

export type ProductsSectionProps = {
  title: string;
  viewAllButton: { text: string; href: string };
  products: ProductCardProps[];
  compact?: boolean;
};