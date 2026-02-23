import { NextResponse, type NextRequest } from 'next/server';
import Creatomate from 'creatomate';

// This API route starts the video generation process using Creatomate.
// It creates a video composition from the provided scenes and audio,
// then starts a render and returns the render ID to the frontend.

const SCENE_DURATION_SECONDS = 7;

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_CREATOMATE_API_KEY;
    if (!apiKey) {
      throw new Error('CREATOMATE_API_KEY is not set in the environment variables.');
    }

    const body = await request.json();
    const { scenes, audioDataUri, storyTitle } = body;

    if (!scenes || !Array.isArray(scenes) || scenes.length === 0 || !audioDataUri) {
      return NextResponse.json({ message: 'Missing required data: scenes and audioDataUri are required.' }, { status: 400 });
    }

    const client = new Creatomate.Client(apiKey);

    // Correctly calculate video duration to include the title card.
    const videoDuration = (scenes.length + 1) * SCENE_DURATION_SECONDS;

    const source = new Creatomate.Source({
      outputFormat: 'mp4',
      width: 1080,
      height: 1920, // Vertical video format
      duration: videoDuration,
      elements: [
        // Add full audio track
        new Creatomate.Audio({
          source: audioDataUri,
          duration: videoDuration,
        }),
        // Add title card
        new Creatomate.Composition({
            duration: SCENE_DURATION_SECONDS,
            elements: [
                new Creatomate.Text({
                    text: storyTitle,
                    fontFamily: 'Poppins',
                    fontWeight: '700',
                    y: '50%',
                    width: '90%',
                    x: '50%',
                    height: '80%',
                    xAlignment: '50%',
                    yAlignment: '50%',
                    fillColor: '#ffffff',
                }),
                 new Creatomate.Rectangle({
                    width: '100%',
                    height: '100%',
                    fillColor: 'rgba(0,0,0,0.6)',
                }),
                new Creatomate.Image({
                    source: scenes[0].imageDataUri, // Use first image as background
                    width: '100%',
                    height: '100%',
                }),
            ]
        }),
        // Add scenes
        ...scenes.map((scene, index) => {
          return new Creatomate.Image({
            track: 2,
            time: (index + 1) * SCENE_DURATION_SECONDS,
            duration: SCENE_DURATION_SECONDS,
            source: scene.imageDataUri,
            // Simple zoom-in animation for engagement
            animations: [
              new Creatomate.Scale({
                startScale: '100%',
                endScale: '110%',
                easing: 'linear',
              }),
            ],
          });
        }),
      ],
    });

    const renders = await client.render({ source });
    const renderId = renders[0].id;

    console.log(`Started video render with ID: ${renderId}`);
    
    return NextResponse.json({ renderId, message: 'Video rendering started successfully.' });

  } catch (error) {
    console.error("Error in /api/generate-video:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ message: `Failed to process video: ${errorMessage}` }, { status: 500 });
  }
}
