import ProductsSection from "@/components/ProductsSection";
import { GenericListPageProps } from "@/types/genericListPageProps";
import {CONFIG} from "../../../config/config";
const GenericListPage = async ({
  searchParams,
  props,
}: {
  searchParams: Promise<{ page?: string; itemsPerPage?: string }>;
  props: GenericListPageProps;
}) => {
  const params = await searchParams;
  const page = params?.page;
  const itemsPerPage = params?.itemsPerPage || CONFIG.ITEMS_PER_PAGE;
  const product = await props.fetchData()

  return (
    <>
      <ProductsSection title={props.pageTitle} viewAllButton={{text: "На главную", href: "/"}} products={products}/>
    </>
  )
}

export default GenericListPage
