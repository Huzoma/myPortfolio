// src/app/api/projects/route.js

import { NextResponse } from 'next/server';
import { getCachedProjectsPayload } from '@/lib/github';

export const revalidate = 3600;

export async function GET() {
  const { projects, source } = await getCachedProjectsPayload();
  return NextResponse.json(
    { projects, source },
    {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    }
  );
}
