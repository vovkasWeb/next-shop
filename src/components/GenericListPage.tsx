import { Suspense } from "react";
import ProductsSection from "@/components/ProductsSection";
import ArticleSection from "@/app/(articles)/ArticlesSection";
import PaginationWrapper from "@/components/PaginationWrapper";
import type { GenericListPageProps } from "@/types/genericListPage";
import { CONFIG } from "@/lib/config";

const GenericListPage = async ({
  searchParams,
  props,
}: {
  searchParams: Promise<{ page?: string; itemsPerPage?: string }>;
  props: GenericListPageProps;
}) => {
  const params = await searchParams;
  const currentPage = Number(params?.page) || 1;
  const perPage = Number(params?.itemsPerPage) || CONFIG.ITEMS_PER_PAGE;
  const startIdx = (currentPage - 1) * perPage;
  const viewAllButton = { text: "На главную", href: "/" } as const;
  const title = props.pageTitle.trim();

  if (props.contentType === "articles") {
    let articles;
    try {
      articles = await props.fetchData();
    } catch {
      return <div className="text-red-500">{props.errorMessage}</div>;
    }

    const paginatedArticles = articles.slice(startIdx, startIdx + perPage);

    return (
      <>
        <ArticleSection
          title={title}
          viewAllButton={viewAllButton}
          articles={paginatedArticles}
        />
        {articles.length > perPage && (
          <Suspense fallback={null}>
            <PaginationWrapper
              totalItems={articles.length}
              currentPage={currentPage}
              basePath={props.basePath}
              contentType="articles"
            />
          </Suspense>
        )}
      </>
    );
  }

  let products;
  try {
    products = await props.fetchData();
  } catch {
    return <div className="text-red-500">{props.errorMessage}</div>;
  }

  const paginatedProducts = products.slice(startIdx, startIdx + perPage);

  return (
    <>
      <ProductsSection
        title={title}
        viewAllButton={viewAllButton}
        products={paginatedProducts}
      />
      {products.length > perPage && (
        <Suspense fallback={null}>
          <PaginationWrapper
            totalItems={products.length}
            currentPage={currentPage}
            basePath={props.basePath}
          />
        </Suspense>
      )}
    </>
  );
};

export default GenericListPage;