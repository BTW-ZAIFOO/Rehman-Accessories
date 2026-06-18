import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Product from "@/models/Product";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

/**
 * GET /api/products/[slug]
 * Fetches a single product details by its unique URL slug.
 */
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    await connectToDatabase();

    // Safely read the dynamic URL params
    const { slug } = await context.params;

    if (!slug) {
      return NextResponse.json(
        { success: false, error: "Product name handle is missing." },
        { status: 400 },
      );
    }

    // Find the item by its lowercase slug identifier
    const product = await Product.findOne({ slug: slug.toLowerCase() }).lean();

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Product not found in our database." },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: product }, { status: 200 });
  } catch (error: any) {
    console.error(`[API Error - Fetching single product details]:`, error);
    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong while getting product details.",
      },
      { status: 500 },
    );
  }
}
