import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

interface ProductResult {
  id: number;
  name: string;
  regular_price: number;
}

export async function GET() {

  const query = `
SELECT * FROM products

  `;

  try {
    const [rows] = await pool.query<RowDataPacket[]>(query);
    const result = rows as ProductResult[];

    if (!result.length) {
      return NextResponse.json({ error: 'No products found' }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error('Error in product search:', err);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
