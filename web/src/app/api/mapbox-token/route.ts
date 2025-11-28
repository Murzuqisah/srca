import { NextResponse } from 'next/server';

export async function GET() {
  const token = process.env.MAPBOX_ACCESS_TOKEN;

  if (!token) {
    return NextResponse.json(
      { error: 'Mapbox access token not configured' },
      { status: 500 }
    );
  }

  // Only expose token through secure API endpoint
  return NextResponse.json({ accessToken: token }, { status: 200 });
}
