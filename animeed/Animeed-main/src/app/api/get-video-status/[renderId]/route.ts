
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { renderId: string } }
) {
  try {
    const apiKey = process.env.CREATOMATE_API_KEY;
    if (!apiKey) {
      throw new Error('CREATOMATE_API_KEY is not set in the environment variables.');
    }

    const renderId = params.renderId;
    if (!renderId) {
        return NextResponse.json({ message: 'Render ID is required.' }, { status: 400 });
    }

    const response = await fetch(`https://api.creatomate.com/v1/renders/${renderId}`, {
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        const errorBody = await response.json();
        throw new Error(`Creatomate API failed with status ${response.status}: ${errorBody.message || 'Unknown error'}`);
    }
    
    const renderStatus = await response.json();

    return NextResponse.json(renderStatus);

  } catch (error) {
    console.error(`Error fetching status for render ${params.renderId}:`, error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ message: `Failed to get video status: ${errorMessage}` }, { status: 500 });
  }
}
