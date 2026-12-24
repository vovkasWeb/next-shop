import { connection } from "next/server";
import { ProductCardProps } from "@/types/product";
import { shuffleArray } from "../../../utils/shuffleArray";
import { fetchAppJson } from "@/lib/app-fetch";
import { getProductsByCategory } from "@/lib/products";

const filterAvailable = (products: ProductCardProps[]) =>
  products.filter((product) => (product.quantity ?? 1) > 0);

const fetchProductsByCategory = async (category: string) => {
  const fromApi = await fetchAppJson<ProductCardProps[]>(
    `/api/products?category=${encodeURIComponent(category)}`
  );

  const products =
    fromApi ?? (await getProductsByCategory(category));

  await connection();
  return shuffleArray(filterAvailable(products));
};

export default fetchProductsByCategory;