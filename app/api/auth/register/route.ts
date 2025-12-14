import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";

// Handle CORS preflight request
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*", // allow all origins
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    // Check if email already exists
    const { data: existingUser, error: fetchError } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") {
      return NextResponse.json(
        { message: "Error checking email", error: fetchError.message },
        { status: 500, headers: { "Access-Control-Allow-Origin": "*" } }
      );
    }

    if (existingUser) {
      return NextResponse.json(
        { message: "Email already exists" },
        { status: 400, headers: { "Access-Control-Allow-Origin": "*" } }
      );
    }

    // Insert user WITHOUT bcrypt
    const { data, error: insertError } = await supabase
      .from("users")
      .insert([{ name, email, password }])
      .select()
      .single();

    if (insertError) {
      return NextResponse.json(
        { message: "Registration failed", error: insertError.message },
        { status: 500, headers: { "Access-Control-Allow-Origin": "*" } }
      );
    }

    return NextResponse.json(
      { message: "Registration successful", user: data },
      { status: 200, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  } catch (err) {
    return NextResponse.json(
      { message: "Server error", error: String(err) },
      { status: 500, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }
}
