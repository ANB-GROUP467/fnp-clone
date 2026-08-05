import { NextResponse } from "next/server";
import { getProducts } from "../../../lib/products";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const filters = searchParams
    .getAll("filters")
    .flatMap((value) => value.split(","))
    .filter(Boolean);
  return NextResponse.json(
    await getProducts({
      category: searchParams.get("category") || "all",
      subcategory: searchParams.get("subcategory"),
      sort: searchParams.get("sort") || "relevance",
      filters,
    }),
  );
}

// export async function POST(request) {}
