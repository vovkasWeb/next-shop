import fetchProductsByCategory from "@/app/(products)/fetchProducts";
import ProductsSection from "@/components/ProductsSection";
import type { ProductCardProps } from "@/types/product";

const NewProducts = async () => {
  let products: ProductCardProps[] = [];
  let loadError = false;

  try {
    products = await fetchProductsByCategory("new");
  } catch {
    loadError = true;
  }

  if (loadError) {
    return (
      <div className="text-red-500">Ошибка: не удалось загрузить новинки</div>
    );
  }

  return (
    <ProductsSection
      title="Новинки"
      viewAllButton={{ text: "Все новинки", href: "/new" }}
      products={products}
      compact
    />
  );
};

export default NewProducts;