import type { ProductCardProps } from "@/types/product";
import { getDB } from "@/lib/db";

export async function getProductsByCategory(
  category: string
): Promise<ProductCardProps[]> {
  const docs = await (await getDB())
    .collection("products")
    .find({ categories: category })
    .toArray();

  return docs.map((doc) => ({
    ...doc,
    _id: doc._id?.toString(),
  })) as ProductCardProps[];
}