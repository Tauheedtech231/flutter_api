import { supabase } from "@/app/lib/supabase";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const cartItemId = Number(id);

  if (Number.isNaN(cartItemId)) {
    return NextResponse.json(
      { message: "Cart item ID is required" },
      {
        status: 400,
        headers: { "Access-Control-Allow-Origin": "*" },
      }
    );
  }

  try {
    const { data, error } = await supabase
      .from("cart_items")
      .delete()
      .eq("id", cartItemId)
      .select();

    if (error) throw error;

    return NextResponse.json(
      { message: "Cart item removed successfully", cartItem: data },
      {
        status: 200,
        headers: { "Access-Control-Allow-Origin": "*" },
      }
    );
  } catch (err) {
    console.error("Failed to delete cart item:", err);

    return NextResponse.json(
      { message: "Failed to delete cart item", error: String(err) },
      {
        status: 500,
        headers: { "Access-Control-Allow-Origin": "*" },
      }
    );
  }
}

/* ---------------- CORS Preflight ---------------- */
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
