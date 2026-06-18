import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Product from "@/models/Product";

/**
 * GET /api/products
 * Fetches, filters, and searches all mobile accessories and parts from the database.
 */
export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const model = searchParams.get("model");
    const query = searchParams.get("query");

    // Build the dynamic filter query based on user choices
    const filterQuery: Record<string, any> = {};

    // Filter by category if one is selected
    if (category && category !== "All") {
      filterQuery.category = category;
    }

    // Filter by phone model compatibility
    if (model) {
      filterQuery.compatibleModels = model;
    }

    // Handle text keyword search smoothly
    if (query) {
      filterQuery.$text = { $search: query };
    }

    // Fetch matching products. Put search match scores first, or sort by newest arrivals.
    const products = await Product.find(filterQuery)
      .sort(query ? { score: { $meta: "textScore" } } : { createdAt: -1 })
      .lean();

    return NextResponse.json(
      { success: true, data: products },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("[API Error - Fetching product list]:", error);
    return NextResponse.json(
      { success: false, error: "Could not load products at this time." },
      { status: 500 },
    );
  }
}
