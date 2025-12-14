import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";

// OPTIONS handler for CORS preflight
export async function OPTIONS() {
  const res = new NextResponse(null, { status: 204 });
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "DELETE, OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

// DELETE handler to remove product
export async function DELETE(req: Request, { params }: { params: Promise<{ id?: string }> }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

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
    const { data, error } = await supabase
      .from("products")
      .delete()
      .eq("id", parseInt(id))
      .select();

    if (error) throw error;

    return new NextResponse(
      JSON.stringify({ message: "Product deleted successfully", product: data }),
      {
        status: 200,
        headers: { "Access-Control-Allow-Origin": "*" },
      }
    );
  } catch (err) {
    return new NextResponse(
      JSON.stringify({ message: "Failed to delete product", error: String(err) }),
      {
        status: 500,
        headers: { "Access-Control-Allow-Origin": "*" },
      }
    );
  }
}
