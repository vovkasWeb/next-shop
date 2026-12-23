import fetchArticles from "@/app/(articles)/fetchArticles";
import ArticleSection from "@/app/(articles)/ArticlesSection";
import type { Article } from "@/types/articles";

const Articles = async () => {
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
      title="Статьи"
      viewAllButton={{ text: "Все статьи", href: "/articles" }}
      articles={articles}
      compact
    />
  );
};

export default Articles;