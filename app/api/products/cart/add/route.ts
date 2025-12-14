import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";

// CORS preflight
export async function OPTIONS() {
  const res = new NextResponse(null, { status: 204 });
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, product_id, quantity } = body;

    if (!username || !product_id) {
      return new NextResponse(
        JSON.stringify({ message: "username and product_id are required" }),
        {
          status: 400,
          headers: { "Access-Control-Allow-Origin": "*" },
        }
      );
    }

    // Check if item already exists for this username
    const { data: existingItem, error: checkError } = await supabase
      .from("cart_items")
      .select("*")
      .eq("username", username)
      .eq("product_id", product_id)
      .single();

    if (checkError && checkError.code !== "PGRST116") {
      throw checkError;
    }

    let insertedData;

    if (existingItem) {
      // Item exists, update quantity
      const { data, error } = await supabase
        .from("cart_items")
        .update({ quantity: existingItem.quantity + (quantity || 1) })
        .eq("id", existingItem.id)
        .select()
        .single();

      if (error) throw error;
      insertedData = data;
    } else {
      // Insert new item
      const { data, error } = await supabase
        .from("cart_items")
        .insert([{ username, product_id, quantity: quantity || 1 }])
        .select()
        .single();

      if (error) throw error;
      insertedData = data;
    }

    return new NextResponse(
      JSON.stringify({ message: "Product added to cart successfully", cartItem: insertedData }),
      {
        status: 200,
        headers: { "Access-Control-Allow-Origin": "*" },
      }
    );
  } catch (err) {
    console.error("Failed to add to cart:", err);
    return new NextResponse(
      JSON.stringify({ message: "Failed to add to cart", error: String(err) }),
      {
        status: 500,
        headers: { "Access-Control-Allow-Origin": "*" },
      }
    );
  }
}
