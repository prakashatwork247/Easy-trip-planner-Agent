import { GoogleGenAI, Type } from "@google/genai";
import type { TripPlan } from '../types';

const tripPlanSchema = {
  type: Type.OBJECT,
  properties: {
    fastestRoute: {
      type: Type.OBJECT,
      properties: {
        method: { type: Type.STRING, description: "e.g., Flight, Train, Car" },
        duration: { type: Type.STRING, description: "e.g., 5 hours 30 minutes" },
        cost: { type: Type.STRING, description: "e.g., ~$250" },
        details: { type: Type.STRING, description: "Brief details about the route, airline, or train line." },
      },
      required: ["method", "duration", "cost", "details"],
    },
    cheapestRoute: {
      type: Type.OBJECT,
      properties: {
        method: { type: Type.STRING, description: "e.g., Bus, Car, Train" },
        duration: { type: Type.STRING, description: "e.g., 12 hours" },
        cost: { type: Type.STRING, description: "e.g., ~$80" },
        details: { type: Type.STRING, description: "Brief details about the route or service." },
      },
      required: ["method", "duration", "cost", "details"],
    },
    packingList: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "An item to pack.",
      },
      description: "A list of essential items to pack based on the destination's climate and activities.",
    },
  },
  required: ["fastestRoute", "cheapestRoute", "packingList"],
};

// FIX: Combined trip plan and architecture prompts into a single prompt for clarity and correct API usage.
const getCombinedPrompt = (start: string, end: string) => `
You have two tasks.

First, you are an expert travel agent. Your task is to plan a trip from ${start} to ${end}.
Provide the following information:
1.  The absolute fastest travel option.
2.  The absolute cheapest travel option.
3.  A personalized packing list based on the destination's climate and typical activities.
This part of the response should be structured as the 'tripPlan' object in the requested JSON format.

Second, you are a software architect. Based on the following project abstract, provide a high-level design for implementing the described agent in Google Cloud Shell. Structure your response with clear headings for Architecture, Components, Deployment, and Scalability. Use Markdown for formatting.
This part of your response should be a markdown string for the 'architecturePlan' field in the requested JSON format.

---
**Project Abstract**

Easy Trip Planner Agent is an AI-powered travel planning system built on Google Cloud, leveraging Gemini language models. The agent receives simple user input specifying the start and end destination and automatically analyses commonly available travel methods—such as flights, trains, buses, and road travel—to recommend both the fastest and most affordable route options. Additionally, the system infers weather and regional factors of the destination to suggest an appropriate packing checklist for a safe and comfortable trip.

The solution does not require a traditional database. Instead, it uses the model's reasoning capability and optional external APIs for maps, distances, or weather to enhance accuracy. The architecture is designed to be scalable and deployable using Google Cloud Shell, Cloud Run, GKE, or Vertex AI, making it suitable for consumer travel apps, enterprise mobility platforms, and AI concierge services.
---

Please provide the final output in the structured JSON format requested.
`;

const getApiKey = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable not set");
  }
  return apiKey;
};

export const generateTripPlan = async (startLocation: string, endLocation: string) => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });

  // Parallel API calls for text and image generation
  // FIX: Correctly structured the `contents` payload as a single string, which is more appropriate than the previous multi-turn format.
  const planPromise = ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: getCombinedPrompt(startLocation, endLocation),
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          tripPlan: tripPlanSchema,
          architecturePlan: { type: Type.STRING, description: "High-level design document in Markdown format." }
        },
        required: ["tripPlan", "architecturePlan"],
      }
    }
  });

  const imagePromise = ai.models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt: `A beautiful, stunning, photorealistic travel photograph of the main landmark in ${endLocation}. Cinematic lighting, high detail.`,
    config: {
      numberOfImages: 1,
      outputMimeType: 'image/jpeg',
      aspectRatio: '16:9',
    },
  });

  try {
    const [planResponse, imageResponse] = await Promise.all([planPromise, imagePromise]);
    
    const responseText = planResponse.text;
    const parsedResponse = JSON.parse(responseText);

    const tripPlan: TripPlan = parsedResponse.tripPlan;
    const architecturePlan: string = parsedResponse.architecturePlan;

    if (!imageResponse.generatedImages || imageResponse.generatedImages.length === 0) {
      throw new Error("Image generation failed to return an image.");
    }
    const base64ImageBytes: string = imageResponse.generatedImages[0].image.imageBytes;
    const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;

    return { tripPlan, architecturePlan, destinationImage: imageUrl };
  } catch (error) {
    console.error("Error generating trip plan:", error);
    throw new Error("Failed to generate trip plan. Please check your inputs and API key.");
  }
};