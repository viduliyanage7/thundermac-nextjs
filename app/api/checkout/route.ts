import { NextResponse } from "next/server";
import pool from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, productId, variants } = body;

    if (!name || !phone || !email || !productId) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    await pool.query(
      "INSERT INTO pre_orders (name, phone, email, productId, variants) VALUES (?, ?, ?, ?, ?)",
      [name, phone, email, productId, variants]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DB insert error:", error);
    return NextResponse.json({ error: "Failed to save data" }, { status: 500 });
  }
}
