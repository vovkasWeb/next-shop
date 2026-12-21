import type { Article } from "@/types/articles";
import { getDB } from "@/lib/db";

/** В коллекции могут быть дубли после повторного migrate — оставляем одну запись на id. */
export async function getArticles(): Promise<Article[]> {
  const docs = await (await getDB()).collection("articles").find().toArray();

  const seenIds = new Set<number>();
  const unique = docs.filter((doc) => {
    const id = doc.id as number | undefined;
    if (id === undefined || seenIds.has(id)) {
      return false;
    }
    seenIds.add(id);
    return true;
  });

  return unique.map((doc) => ({
    ...doc,
    _id: doc._id?.toString() ?? "",
  })) as Article[];
}