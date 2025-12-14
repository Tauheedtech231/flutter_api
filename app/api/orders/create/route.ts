import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, items, total_amount, order_date } = body;

    if (!username || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { message: "Invalid request: username and items are required" },
        { status: 400, headers: { "Access-Control-Allow-Origin": "*" } }
      );
    }

    // Insert into orders table
    const { data: orderData, error: orderError } = await supabase
      .from("orders")
      .insert([{ username, total_amount, order_date, status: "Confirmed" }])
      .select()
      .single();

    if (orderError) throw orderError;

    const orderId = orderData.id;

    // Insert items into order_items table
    const orderItemsPayload = items.map((item: any) => ({
      order_id: orderId,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price,
    }));

    const { data: itemsData, error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItemsPayload)
      .select();

    if (itemsError) throw itemsError;

    // Optionally, delete items from cart_items table
    const productIds = items.map((item: any) => item.product_id);
    const { error: deleteCartError } = await supabase
      .from("cart_items")
      .delete()
      .in("product_id", productIds)
      .eq("username", username);

    if (deleteCartError) console.error("Failed to delete cart items:", deleteCartError);

    return NextResponse.json(
      {
        message: "Order placed successfully",
        order: orderData,
        items: itemsData,
      },
      { status: 201, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  } catch (err) {
    console.error("Failed to place order:", err);
    return NextResponse.json(
      { message: "Failed to place order", error: String(err) },
      { status: 500, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }
}

// OPTIONS for CORS preflight
export async function OPTIONS() {
  const res = new NextResponse(null, { status: 204 });
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}
