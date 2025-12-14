import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";


export async function GET() {
  // Query the real 'users' table
  const { data, error } = await supabase.from("users").select("*");

  return NextResponse.json({
    connected: !error,
    error,
    data
  });
}
