import { Suspense } from "react";
import { connection } from "next/server";
import ProductCard from "@/components/ProductCard";
import { ProductCardProps } from "@/types/product";
import ViewAllButton from "@/components/ViewAllButton";
import { getDB } from "@/lib/db";

async function AllUserPurchasesContent() {
  await connection();

  let purchases: ProductCardProps[] = [];
  let error: string | null = null;

  try {
    const db = await getDB();
    const user = await db.collection("users").findOne({});

    if (!user?.purchases?.length) {
      purchases = [];
    } else {
      const productIds = user.purchases.map((p: { id: number }) => p.id);
      const docs = await db
        .collection("products")
        .find({ id: { $in: productIds } })
        .toArray();

      purchases = docs.map((product) => {
        const { discountPercent, ...rest } = product;
        void discountPercent;
        return {
          ...rest,
          _id: rest._id?.toString(),
        };
      }) as ProductCardProps[];
    }
  } catch (err) {
    error = "Ошибка получения всех купленных продуктов";
    console.error("Ошибка в компоненте AllUserPurchases:", err);
  }

  if (error) {
    return <div className="text-red-500">Ошибка: {error}</div>;
  }

  return (
    <section>
      <div className="px-[max(12px,calc((100%-1208px)/2))] flex flex-col mt-20 mb-20">
        <div className="mb-4 md:mb-8 xl:mb-10 flex flex-row justify-between">
          <h2 className="text-2xl xl:text-4xl text-left font-bold text-[#414141]">
            Покупали раньше
          </h2>
          <ViewAllButton btnText="На главную" href="/" />
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 xl:gap-10 justify-items-center">
          {purchases.map((item) => (
            <li key={item.id}>
              <ProductCard {...item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const purchasesFallback = (
  <section className="px-[max(12px,calc((100%-1208px)/2))] mt-20">
    <div className="h-10 w-56 rounded bg-[#f3f2f1] animate-pulse mb-8" />
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 xl:gap-10">
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          className="h-64 rounded bg-[#f3f2f1] animate-pulse"
        />
      ))}
    </div>
  </section>
);

export default function PurchasesPage() {
  return (
    <Suspense fallback={purchasesFallback}>
      <AllUserPurchasesContent />
    </Suspense>
  );
}