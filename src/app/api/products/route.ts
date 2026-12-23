import { connection } from "next/server";
import { getDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  await connection();

  try {
    const category = new URL(request.url).searchParams.get("category");

    if (!category) {
      return NextResponse.json(
        { message: "Параметр категории обязателен" },
        { status: 400 }
      );
    }

    const products = await (await getDB())
      .collection("products")
      .find({ categories: category })
      .toArray();

    return NextResponse.json(
      products.map((product) => ({
        ...product,
        _id: product._id?.toString(),
      }))
    );
  } catch (error) {
    console.error("Ошибка сервера:", error);
    return NextResponse.json(
      { message: "Ошибка при загрузке продуктов" },
      { status: 500 }
    );
  }
}