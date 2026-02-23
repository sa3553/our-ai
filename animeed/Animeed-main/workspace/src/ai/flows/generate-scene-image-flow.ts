
'use server';
/**
 * @fileOverview An AI agent that generates an image for a scene based on a prompt.
 *
 * - generateSceneImage - A function that handles scene image generation.
 * - GenerateSceneImageInput - The input type for the generateSceneImage function.
 * - GenerateSceneImageOutput - The return type for the generateSceneImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSceneImageInputSchema = z.object({
  imagePrompt: z.string().describe('A detailed prompt to guide the AI image generator.'),
});
export type GenerateSceneImageInput = z.infer<typeof GenerateSceneImageInputSchema>;

const GenerateSceneImageOutputSchema = z.object({
  imageDataUri: z.string().describe("The generated image as a data URI. Format: 'data:image/<format>;base64,<encoded_data>'."),
  feedback: z.string().describe('Feedback message about the image generation process.'),
});
export type GenerateSceneImageOutput = z.infer<typeof GenerateSceneImageOutputSchema>;

export async function generateSceneImage(
  input: GenerateSceneImageInput
): Promise<GenerateSceneImageOutput> {
  return generateSceneImageFlow(input);
}

const generateSceneImageFlow = ai.defineFlow(
  {
    name: 'generateSceneImageFlow',
    inputSchema: GenerateSceneImageInputSchema,
    outputSchema: GenerateSceneImageOutputSchema,
  },
  async (input) => {
    try {
      const {media} = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation', // Use stable image generation model
        prompt: input.imagePrompt,
        config: {
          responseModalities: ['IMAGE', 'TEXT'], // Must request both for this model
        },
      });

      if (!media || !media.url) {
        // Fallback placeholder if image generation somehow fails or returns no URL
        console.warn('Image generation did not return a valid media URL. Using placeholder.');
        return {
          imageDataUri: 'https://placehold.co/1080x1920.png?text=Image+Error',
          feedback: 'Image generation failed to produce a valid image, placeholder used.',
        };
      }
      
      return {
        imageDataUri: media.url, // This will be a data URI like "data:image/png;base64,..."
        feedback: 'Scene image generated successfully.',
      };
    } catch (error) {
      console.error("Error generating scene image:", error);
      // Return a placeholder in case of an error
      return {
        imageDataUri: 'https://placehold.co/1080x1920.png?text=Generation+Failed',
        feedback: 'Error during image generation, placeholder used.',
      };
    }
  }
);
