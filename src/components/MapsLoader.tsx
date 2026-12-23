"use client";

import dynamic from "next/dynamic";

const Maps = dynamic(() => import("@/components/Maps"), {
  ssr: false,
  loading: () => (
    <section>
      <div
        className="w-full rounded bg-[#f3f2f1] h-[354px]"
        aria-label="Загрузка карты"
      />
    </section>
  ),
});

export default function MapsLoader() {
  return <Maps />;
}