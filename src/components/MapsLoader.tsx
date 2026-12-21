"use client";

import dynamic from "next/dynamic";

const Maps = dynamic(() => import("@/components/Maps"), { ssr: false });

const MapsLoader = () => {
  return <Maps />;
};

export default MapsLoader;