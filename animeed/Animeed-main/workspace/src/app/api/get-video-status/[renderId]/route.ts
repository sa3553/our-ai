import { NextResponse, type NextRequest } from 'next/server';
import Creatomate from 'creatomate';

// This API route polls Creatomate for the status of a specific video render.

export async function GET(
  request: NextRequest,
  { params }: { params: { renderId: string } }
) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_CREATOMATE_API_KEY;
    if (!apiKey) {
      throw new Error('CREATOMATE_API_KEY is not set in the environment variables.');
    }

    const renderId = params.renderId;
    if (!renderId) {
        return NextResponse.json({ message: 'Render ID is required.' }, { status: 400 });
    }

    const client = new Creatomate.Client(apiKey);
    
    const render = await client.getRender(renderId);

    return NextResponse.json(render);

  } catch (error) {
    console.error(`Error fetching status for render ${params.renderId}:`, error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ message: `Failed to get video status: ${errorMessage}` }, { status: 500 });
  }
}
