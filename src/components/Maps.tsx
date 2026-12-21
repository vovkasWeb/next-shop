"use client";

import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import { useEffect, useState } from "react";
import { locations, type LocationKey } from "@/data/locations";

const locationKeys = Object.keys(locations) as LocationKey[];

const yandexMapsApiKey = process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY;

const MapsPlaceholder = () => (
  <section>
    <div className="flex flex-col justify-center xl:max-w-[1208px] text-[#414141]">
      <h2 className="mb-4 md:mb-8 xl:mb-10 text-2xl xl:text-4xl text-left font-bold">
        Наши магазины
      </h2>
      <div
        className="w-full rounded bg-[#f3f2f1]"
        style={{ height: 354 }}
        aria-hidden
      />
    </div>
  </section>
);

const Maps = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [currentLocation, setCurrentLocation] =
    useState<LocationKey>("archangelsk");
  const currentLocationData = locations[currentLocation];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <MapsPlaceholder />;
  }

  if (!yandexMapsApiKey) {
    return (
      <section>
        <div className="flex flex-col justify-center xl:max-w-[1208px] text-[#414141]">
          <h2 className="mb-4 text-2xl font-bold">Наши магазины</h2>
          <p className="text-[#606060]">
            Добавьте ключ{" "}
            <code className="text-sm">NEXT_PUBLIC_YANDEX_MAPS_API_KEY</code> в{" "}
            <code className="text-sm">.env.local</code>.
          </p>
        </div>
      </section>
    );
  }

  return (
    <YMaps
      query={{
        lang: "ru_RU",
        apikey: yandexMapsApiKey,
        load: "package.full",
      }}
    >
      <section>
        <div className="flex flex-col justify-center xl:max-w-[1208px] text-[#414141]">
          <h2 className="mb-4 md:mb-8 xl:mb-10 text-2xl xl:text-4xl text-left font-bold">
            Наши магазины
          </h2>
          <div className="flex flex-wrap gap-x-2 gap-y-3 mb-5">
            {locationKeys.map((key) => {
              const isActive = currentLocation === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCurrentLocation(key)}
                  className={`p-2 text-xs justify-center items-center active:shadow-(--shadow-button-active) border-none rounded cursor-pointer transition-colors duration-300 ${
                    isActive
                      ? "bg-(--color-primary) text-white hover:shadow-(--shadow-button-default)"
                      : "bg-[#f3f2f1] hover:shadow-(--shadow-button-secondary)"
                  }`}
                >
                  {locations[key].name}
                </button>
              );
            })}
          </div>
          <Map
            options={{ suppressMapOpenBlock: true }}
            state={{ center: currentLocationData.center, zoom: 12 }}
            width="100%"
            height="354px"
          >
            {currentLocationData.shops.map((shop) => (
              <Placemark
                key={shop.id}
                geometry={shop.coordinates}
                properties={{
                  hintContent: shop.name,
                }}
                options={{
                  iconLayout: "default#image",
                  iconImageHref: "/icons-map/icon-location.svg",
                  iconImageSize: [32, 32],
                  iconImageOffset: [-16, -32],
                }}
              />
            ))}
          </Map>
        </div>
      </section>
    </YMaps>
  );
};

export default Maps;