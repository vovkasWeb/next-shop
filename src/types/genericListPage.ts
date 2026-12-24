import type { Article } from "./articles";
import type { ProductCardProps } from "./product";

type GenericListPageBase = {
  pageTitle: string;
  basePath: string;
  errorMessage: string;
};

export type GenericListPageProps =
  | (GenericListPageBase & {
      fetchData: () => Promise<ProductCardProps[]>;
      contentType?: undefined;
    })
  | (GenericListPageBase & {
      fetchData: () => Promise<Article[]>;
      contentType: "articles";
    });