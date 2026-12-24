import fetchPurchases from "@/app/(user)/fetchPurchases";
import GenericListPage from "@/components/GenericListPage";

export const metadata = {
  title: 'Покупки в магазине "Северяночка"',
  description: 'Ранее купленные товары',
};

const AllPurchases = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; itemsPerPage?: string }>;
}) => (
  <GenericListPage
    searchParams={searchParams}
    props={{
      fetchData: () => fetchPurchases(),
      pageTitle: "Все покупки",
      basePath: "/purchases",
      errorMessage: "Ошибка: не удалось загрузить покупки",
    }}
  />
);

export default AllPurchases;