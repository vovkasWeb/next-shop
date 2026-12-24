"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const segmentLabels: Record<string, string> = {
  actions: "Акции",
  new: "Новинки",
  articles: "Статьи",
  purchases: "Покупки",
};

const formatSegmentLabel = (segment: string) =>
  segmentLabels[segment] ??
  segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ");

const Breadcrumbs = () => {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  const pathSegments = pathname.split("/").filter(Boolean);

  const breadcrumbs = [
    { label: "Главная", href: "/", isLast: false },
    ...pathSegments.map((segment, index) => {
      const href = "/" + pathSegments.slice(0, index + 1).join("/");
      return {
        label: formatSegmentLabel(segment),
        href,
        isLast: index === pathSegments.length - 1,
      };
    }),
  ];

  return (
    <nav
      aria-label="Хлебные крошки"
      className="px-[max(12px,calc((100%-1208px)/2))] my-6 text-sm text-[#606060]"
    >
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {breadcrumbs.map((item, index) => (
          <li key={`${item.href}-${index}`} className="flex items-center gap-x-2">
            {index > 0 && (
              <span className="text-[#bfbfbf]" aria-hidden>
                /
              </span>
            )}
            {item.isLast ? (
              <span className="text-[#414141] font-medium">{item.label}</span>
            ) : (
              <Link
                href={item.href}
                className="hover:text-[#414141] transition-colors duration-300"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;