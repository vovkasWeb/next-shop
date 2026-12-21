import { Suspense } from "react";
import { connection } from "next/server";
import ShuffledProductGrid from "@/components/ShuffledProductGrid";
import { ProductCardProps } from "@/types/product";
import ViewAllButton from "@/components/ViewAllButton";
import { getDB } from "@/lib/db";

async function AllActionsContent() {
  await connection();

  let products: ProductCardProps[] = [];
  let error: string | null = null;

  try {
    const db = await getDB();
    const docs = await db
      .collection("products")
      .find({ categories: "actions" })
      .toArray();

    products = docs.map((doc) => ({
      ...doc,
      _id: doc._id?.toString(),
    })) as ProductCardProps[];
  } catch (err) {
    error = "Ошибка получения всех акционных продуктов";
    console.error("Ошибка в компоненте AllActions:", err);
  }

  if (error) {
    return <div className="text-red-500">Ошибка: {error}</div>;
  }

  return (
    <section>
      <div className="px-[max(12px,calc((100%-1208px)/2))] flex flex-col mt-20 mb-20">
        <div className="mb-4 md:mb-8 xl:mb-10 flex flex-row justify-between">
          <h2 className="text-2xl xl:text-4xl text-left font-bold text-[#414141]">
            Все акции
          </h2>
          <ViewAllButton btnText="На главную" href="/" />
        </div>
        <ShuffledProductGrid products={products} layout="full" />
      </div>
    </section>
  );
}

const actionsFallback = (
  <section className="px-[max(12px,calc((100%-1208px)/2))] mt-20">
    <div className="h-10 w-48 rounded bg-[#f3f2f1] animate-pulse mb-8" />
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

export default function ActionsPage() {
  return (
    <Suspense fallback={actionsFallback}>
      <AllActionsContent />
    </Suspense>
  );
}