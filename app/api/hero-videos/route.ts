// app/api/hero-videos/route.ts
import { NextRequest, NextResponse } from "next/server";

const CDN_BASE = "https://vz-df10def1-2f0.b-cdn.net";

interface BunnyVideo {
  guid: string;
  title: string;
  collectionId: string;
  status: number;
}

export async function GET(req: NextRequest) {
  const collectionId = req.nextUrl.searchParams.get("collectionId");

  if (!collectionId) {
    return NextResponse.json({ error: "Missing collectionId" }, { status: 400 });
  }

  const libraryId = process.env.BUNNY_LIBRARY_ID;
  const apiKey = process.env.BUNNY_API_KEY;

  if (!libraryId || !apiKey) {
    return NextResponse.json({ error: "Server misconfiguration" }, { status: 500 });
  }

  const url =
    `https://video.bunnycdn.com/library/${libraryId}/videos` +
    `?collection=${encodeURIComponent(collectionId)}` +
    `&itemsPerPage=100&orderBy=date&page=1`;

  const res = await fetch(url, {
    headers: {
      AccessKey: apiKey,
      accept: "application/json",
    },
    // Cache this response for 60s at the edge
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: `BunnyCDN error: ${res.status}` },
      { status: res.status }
    );
  }

  const data = await res.json();

  const videos = (data.items as BunnyVideo[])
    .filter((v) => v.status === 4 && v.collectionId === collectionId)
    .map((v) => ({
      guid: v.guid,
      title: v.title,
      hlsUrl: `${CDN_BASE}/${v.guid}/playlist.m3u8`,
      posterUrl: `${CDN_BASE}/${v.guid}/thumbnail.jpg`,
    }));

  return NextResponse.json({ videos });
}
