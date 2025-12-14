import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";

// Handle preflight requests
export async function OPTIONS() {
  const res = new NextResponse(null, { status: 204 });
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

export async function GET(req: Request) {
  try {
    // Fetch all orders
    const { data: orders, error } = await supabase
      .from("orders")
      .select("*")
       .order("order_date", { ascending: false });
       console.log("Fetched orders:", orders)

    if (error) throw error;

    const res = NextResponse.json(
      { message: "Orders fetched successfully", orders },
      { status: 200 }
    );

    // CORS headers
    res.headers.set("Access-Control-Allow-Origin", "*");
    res.headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.headers.set("Access-Control-Allow-Headers", "Content-Type");

    return res;
  } catch (err) {
    console.error("Failed to fetch orders:", err);

    const res = NextResponse.json(
      { message: "Failed to fetch orders", error: String(err) },
      { status: 500 }
    );

    // CORS headers
    res.headers.set("Access-Control-Allow-Origin", "*");
    res.headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.headers.set("Access-Control-Allow-Headers", "Content-Type");

    return res;
  }
}
