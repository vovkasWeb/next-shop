import fetchPurchases from "@/app/(user)/fetchPurchases";
import ProductsSection from "@/components/ProductsSection";
import type { ProductCardProps } from "@/types/product";

const Purchases = async () => {
  let purchases: ProductCardProps[] = [];
  let loadError = false;

  try {
    purchases = await fetchPurchases();
  } catch {
    loadError = true;
  }

  if (loadError) {
    return (
      <div className="text-red-500">
        Ошибка: не удалось загрузить Ваши покупки
      </div>
    );
  }

  return (
    <ProductsSection
      title="Покупали раньше"
      viewAllButton={{ text: "Все покупки", href: "/purchases" }}
      products={purchases}
      compact
    />
  );
};

export default Purchases;