import type { Article } from "@/types/articles";

export type ArticlesSectionProps = {
  title: string;
  viewAllButton: { text: string; href: string };
  articles: Article[];
  compact?: boolean;
};