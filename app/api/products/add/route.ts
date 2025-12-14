import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";

// Handle CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export async function POST(req: Request) {
  try {
    const { name, description, price, image } = await req.json();

    const { data, error } = await supabase
      .from("products")
      .insert([{ name, description, price, image }])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(
      { message: "Product added successfully", product: data },
      { status: 200, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  } catch (err) {
    return NextResponse.json(
      { message: "Failed to add product", error: String(err) },
      { status: 500, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }
}
