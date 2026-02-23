
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface VideoPlayerProps {
  videoUrl: string;
  posterUrl?: string | null;
}

export function VideoPlayer({ videoUrl, posterUrl }: VideoPlayerProps) {
  return (
    <Card className="w-full max-w-lg mx-auto shadow-2xl overflow-hidden mt-8">
      <CardHeader>
        <CardTitle className="text-center">Your Video is Ready!</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="aspect-[9/16] relative bg-black">
          <video
            src={videoUrl}
            poster={posterUrl || ''}
            controls
            className="w-full h-full"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </CardContent>
    </Card>
  );
}
