import type { ProductCardProps } from "@/types/product";
import { getDB } from "@/lib/db";

export async function getUserPurchases(): Promise<ProductCardProps[]> {
  const db = await getDB();
  const user = await db.collection("users").findOne({});

  if (!user?.purchases?.length) {
    return [];
  }

  const productIds = user.purchases.map((p: { id: number }) => p.id);
  const docs = await db
    .collection("products")
    .find({ id: { $in: productIds } })
    .toArray();

  return docs.map((product) => {
    const { discountPercent, ...rest } = product;
    void discountPercent;
    return {
      ...rest,
      _id: rest._id?.toString(),
    };
  }) as ProductCardProps[];
}