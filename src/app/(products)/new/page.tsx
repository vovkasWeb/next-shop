import fetchProductsByCategory from "@/app/(products)/fetchProducts";
import ProductsSection from "@/components/ProductsSection";
import type { ProductCardProps } from "@/types/product";

export const metadata = {
  title: 'Новинки магазина "Северяночка"',
  description: 'Новые товары магазина "Северяночка"',
};

const AllNew = async () => {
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
      title="Все новинки"
      viewAllButton={{ text: "На главную", href: "/" }}
      products={products}
    />
  );
};

export default AllNew;