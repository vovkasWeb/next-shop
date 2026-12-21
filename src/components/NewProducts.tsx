import { connection } from "next/server";
import ShuffledProductGrid from "./ShuffledProductGrid";
import { ProductCardProps } from "@/types/product";
import ViewAllButton from "./ViewAllButton";
import { getDB } from "@/lib/db";

const NewProducts = async () => {
  await connection();

  let products: ProductCardProps[] = [];
  let error: string | null = null;

  try {
    const db = await getDB();
    const docs = await db
      .collection("products")
      .find({ categories: "new" })
      .toArray();

    products = docs.map((doc) => ({
      ...doc,
      _id: doc._id?.toString(),
    })) as ProductCardProps[];
  } catch (err) {
    error = "Ошибка получения новых продуктов";
    console.error("Ошибка в компоненте NewProducts:", err);
  }

  if (error) {
    return <div className="text-red-500">Ошибка: {error}</div>;
  }

  return (
    <section>
      <div className="flex flex-col ">
        <div className="mb-4 md:mb-8 xl:mb-10 flex flex-row justify-between">
          <h2 className="text-2xl xl:text-4xl text-left font-bold text-[#414141]">
            Новинки
          </h2>
          <ViewAllButton btnText="Все новинки" href="/new" />
        </div>
        <ShuffledProductGrid products={products} />
      </div>
    </section>
  );
};

export default NewProducts;