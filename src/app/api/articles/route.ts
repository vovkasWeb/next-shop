import { getArticles } from "@/lib/articles";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const articles = await getArticles();
    return NextResponse.json(articles);
  } catch (error) {
    console.error("Ошибка сервера:", error);
    return NextResponse.json({ message: "Ошибка при загрузке статей" }, { status: 500 });
  }
}