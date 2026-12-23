import { ProductCardProps } from "@/types/product";
import { fetchAppJson } from "@/lib/app-fetch";
import { getUserPurchases } from "@/lib/purchases";

const fetchPurchases = async () => {
  const fromApi = await fetchAppJson<ProductCardProps[]>(
    "/api/users/purchases"
  );

  return fromApi ?? (await getUserPurchases());
};

export default fetchPurchases;