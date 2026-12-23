"use client";

import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import { useState } from "react";
import { locations, type LocationKey } from "@/data/locations";

const yandexMapsApiKey = process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY;

const Maps = () => {
  const [currentLocation, setCurrentLocation] =
    useState<LocationKey>("archangelsk");
  const currentLocationData = locations[currentLocation];

  if (!yandexMapsApiKey) {
    return null;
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
            {(Object.keys(locations) as LocationKey[]).map((key) => {
              const isActive = currentLocation === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCurrentLocation(key)}
                  className={`p-2 text-xs justify-center items-center active:shadow-(--shadow-button-active) border-none rounded cursor-pointer transition-colors duration-300 ${
                    isActive
                      ? "bg-(--color-primary) text-white hover: shadow-(--shadow-button-default)"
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
            defaultState={{ center: currentLocationData.center, zoom: 12 }}
            state={{ center: currentLocationData.center, zoom: 12 }}
            width="100%"
            height="354px"
          >
            {locations[currentLocation].shops.map((shop) => (
              <Placemark
                key={shop.id}
                geometry={shop.coordinates}
                properties={{
                  hintContent: shop.name
                }}
                options={{
                  iconLayout: "default#image",
                  iconImageHref: "/icons-map/icon-location.svg",
                  iconImageSize: [32, 32],
                  iconOffset: [-16, -16],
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