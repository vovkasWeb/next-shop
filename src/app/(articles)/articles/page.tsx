import fetchArticles from "@/app/(articles)/fetchArticles";
import ArticleSection from "@/app/(articles)/ArticlesSection";
import type { Article } from "@/types/articles";

export const metadata = {
  title: 'Статьи на сайте магазина "Северяночка"',
  description: 'Читайте статьи на сайте магазина "Северяночка"',
};

const AllArticles  = async ({
  searchParams
}:{
  searchParams:Promise<{page?: string;itemsPerPage?:string}>
}) => {
  let articles: Article[] = [];
  let loadError = false;

  try {
    articles = await fetchArticles();
  } catch {
    loadError = true;
  }

  if (loadError) {
    return (
      <div className="text-red-500">Ошибка: не удалось загрузить статьи</div>
    );
  }

  return (
    <ArticleSection
      title="Все статьи"
      viewAllButton={{ text: "На главную", href: "/" }}
      articles={articles}
    />
  );
};

export default AllArticles;