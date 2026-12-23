import fetchProductsByCategory from "@/app/(products)/fetchProducts";
import ProductsSection from "@/components/ProductsSection";
import type { ProductCardProps } from "@/types/product";

const Actions = async () => {
  let products: ProductCardProps[] = [];
  let loadError = false;

  try {
    products = await fetchProductsByCategory("actions");
  } catch {
    loadError = true;
  }

  if (loadError) {
    return (
      <div className="text-red-500">Ошибка: не удалось загрузить акции</div>
    );
  }

  return (
    <ProductsSection
      title="Акции"
      viewAllButton={{ text: "Все акции", href: "/actions" }}
      products={products}
      compact
    />
  );
};

export default Actions;