import fetchArticles from "@/app/(articles)/fetchArticles";
import GenericListPage from "@/components/GenericListPage";

export const metadata = {
  title: 'Статьи на сайте магазина "Северяночка"',
  description: 'Читайте статьи на сайте магазина "Северяночка"',
};

const AllArticles = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; itemsPerPage?: string }>;
}) => (
  <GenericListPage
    searchParams={searchParams}
    props={{
      fetchData: () => fetchArticles(),
      pageTitle: "Все статьи",
      basePath: "/articles",
      errorMessage: "Ошибка: не удалось загрузить статьи",
      contentType: "articles",
    }}
  />
);

export default AllArticles;