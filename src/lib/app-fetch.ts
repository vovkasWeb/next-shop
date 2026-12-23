import { getBaseUrl } from "@/lib/get-base-url";

const defaultRevalidate = { next: { revalidate: 3600 } } as const;

/** Запрос к своему API: в dev — актуальный host; при недоступности API — null. */
export async function fetchAppJson<T>(path: string): Promise<T | null> {
  try {
    const baseUrl = await getBaseUrl();
    const res = await fetch(`${baseUrl}${path}`, defaultRevalidate);

    if (!res.ok) {
      return null;
    }

    return (await res.json()) as T;
  } catch {
    return null;
  }
}