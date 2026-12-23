import fetchPurchases from "@/app/(user)/fetchPurchases";
import ProductsSection from "@/components/ProductsSection";
import type { ProductCardProps } from "@/types/product";

const AllPurchases = async () => {
  let purchases: ProductCardProps[] = [];
  let loadError = false;

  try {
    purchases = await fetchPurchases();
  } catch {
    loadError = true;
  }

  if (loadError) {
    return (
      <div className="text-red-500">Ошибка: не удалось загрузить покупки</div>
    );
  }

  return (
    <ProductsSection
      title="Все покупки"
      viewAllButton={{ text: "На главную", href: "/" }}
      products={purchases}
    />
  );
};

export default AllPurchases;