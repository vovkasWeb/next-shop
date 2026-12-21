import { Suspense } from "react";
import Image from "next/image";
import { connection } from "next/server";
import { Article } from "@/types/articles";
import ViewAllButton from "@/components/ViewAllButton";
import { getArticles } from "@/lib/articles";

async function AllArticlesContent() {
  await connection();

  let articles: Article[] = [];
  let error: string | null = null;

  try {
    articles = await getArticles();
  } catch (err) {
    error = "Ошибка получения всех статей";
    console.error("Ошибка в компоненте AllArticle:", err);
  }

  if (error) {
    return <div className="text-red-500">Ошибка: {error}</div>;
  }

  return (
    <section>
      <div className="px-[max(12px,calc((100%-1208px)/2))] flex flex-col mt-20 mb-20 text-[#414141]">
        <div className="mb-4 md:mb-8 xl:mb-10 flex flex-row justify-between">
          <h2 className="text-2xl xl:text-4xl text-left font-bold text-[#414141]">
            Статьи
          </h2>
          <ViewAllButton btnText="На главную" href="/" />
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <li key={article.id} className="h-75 md:h-105">
              <article className="bg-white h-full flex flex-col rounded overflow-hidden shadow-(--shadow-card) hover:shadow-(--shadow-article) duration-300">
                <div className="relative h-48 w-full">
                  <Image
                    src={article.img}
                    alt={article.title}
                    fill
                    className="object-cover"
                    quality={100}
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
                <div className="p-2.5 flex-1 flex flex-col gap-y-2.5 leading-[1.5]">
                  <time className="text-[8px] text-[#8f8f8f]">
                    {new Date(article.createdAt).toLocaleDateString("ru-RU")}
                  </time>
                  <h3 className="text-[#414141] text-base font-bold xl:text-lg">
                    {article.title}
                  </h3>
                  <p className="text-[#414141] line-clamp-3 text-xs xl:text-base">
                    {article.text}
                  </p>
                  <button
                    type="button"
                    className="rounded mt-auto w-37.5 h-10 bg-[#E5FFDE] text-base text-[#70C05B] hover:bg-(--color-primary) hover:shadow-(--shadow-button-default) hover:text-white active:shadow-(--shadow-button-active) duration-300 cursor-pointer"
                  >
                    Подробнее
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const articlesFallback = (
  <section className="px-[max(12px,calc((100%-1208px)/2))] mt-20">
    <div className="h-10 w-32 rounded bg-[#f3f2f1] animate-pulse mb-8" />
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {Array.from({ length: 6 }, (_, i) => (
        <div
          key={i}
          className="h-96 rounded bg-[#f3f2f1] animate-pulse"
        />
      ))}
    </div>
  </section>
);

export default function ArticlesPage() {
  return (
    <Suspense fallback={articlesFallback}>
      <AllArticlesContent />
    </Suspense>
  );
}