import { Article } from "@/types/articles";
import { fetchAppJson } from "@/lib/app-fetch";
import { getArticles } from "@/lib/articles";

const fetchArticles = async () => {
  const fromApi = await fetchAppJson<Article[]>("/api/articles");

  return fromApi ?? (await getArticles());
};

export default fetchArticles;