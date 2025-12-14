import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";

// OPTIONS handler for CORS preflight
export async function OPTIONS() {
  const res = new NextResponse(null, { status: 204 });
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "PUT, OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

// PUT handler to update product
export async function PUT(req: Request, { params }: { params: Promise<{ id?: string }> }) {
  // Unwrap the promise to get actual params
  const resolvedParams = await params;
  const id = resolvedParams.id;
  console.log("Received ID:", id);

  if (!id) {
    console.warn("Product ID is missing or undefined!");
    return new NextResponse(
      JSON.stringify({ message: "Product ID is missing or undefined" }),
      {
        status: 400,
        headers: { "Access-Control-Allow-Origin": "*" },
      }
    );
  }

  try {
    const body = await req.json();
    const { name, description, price, image } = body;

    console.log("Updating Product ID:", id);
    console.log("New Name:", name);

    const { data, error } = await supabase
      .from("products")
      .update({ name, description, price, image })
      .eq("id", parseInt(id)) // ensure integer
      .select()
      .single();

    if (error) {
      console.error("Supabase Update Error:", error);
      throw error;
    }

    console.log("Updated Product:", data);

    return new NextResponse(
      JSON.stringify({
        message: "Product updated successfully",
        product: { id: data.id, name: data.name },
      }),
      {
        status: 200,
        headers: { "Access-Control-Allow-Origin": "*" },
      }
    );
  } catch (err) {
    console.error("Failed to update product:", err);
    return new NextResponse(
      JSON.stringify({ message: "Failed to update product", error: String(err) }),
      {
        status: 500,
        headers: { "Access-Control-Allow-Origin": "*" },
      }
    );
  }
}
