import { Suspense } from "react";
import Actions from "@/components/Actions";
import Articles from "@/components/Articles";
import MapsLoader from "@/components/MapsLoader";
import NewProducts from "@/components/NewProducts";
import Purchases from "@/components/Purchases";
import Slider from "@/components/slider/Slider";
import SpecialOffers from "@/components/SpecialOffers";

export default function Home() {
  return (
    <main className="w-full mx-auto mb-20">
      <Slider />
      <div className="px-[max(12px,calc((100%-1208px)/2))] flex flex-col gap-y-20 md:mb-25 xl:mb-30">
        <Suspense
          fallback={
            <div className="h-80 rounded bg-[#f3f2f1] animate-pulse" />
          }
        >
          <Actions />
        </Suspense>
        <Suspense
          fallback={
            <div className="h-80 rounded bg-[#f3f2f1] animate-pulse" />
          }
        >
          <NewProducts />
        </Suspense>
        <Purchases />
        <SpecialOffers />
        <Suspense
          fallback={
            <div
              className="w-full rounded bg-[#f3f2f1] h-[354px]"
              aria-label="Загрузка карты"
            />
          }
        >
          <MapsLoader />
        </Suspense>
        <Suspense
          fallback={
            <div className="h-96 rounded bg-[#f3f2f1] animate-pulse" />
          }
        >
          <Articles />
        </Suspense>
      </div>
    </main>
  );
}