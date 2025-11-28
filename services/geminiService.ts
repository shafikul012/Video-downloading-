import { GoogleGenAI } from "@google/genai";
import { VideoMetadata, Source } from "../types";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeUrl = async (url: string): Promise<VideoMetadata> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const prompt = `
    Analyze the following social media URL: ${url}
    
    Using Google Search Grounding, find detailed information about this content (title, author, views, upload date, description).
    
    Return a strictly valid JSON object. 
    IMPORTANT: Do not include any Markdown formatting (no \`\`\`json or \`\`\`). Just return the raw JSON string.
    
    The JSON must strictly adhere to this structure:
    {
      "title": "string",
      "author": "string",
      "platform": "YouTube" | "Facebook" | "Instagram" | "Unknown",
      "descriptionSummary": "string (concise 2-sentence summary)",
      "hashtags": ["string", "string"],
      "estimatedViews": "string",
      "uploadDate": "string",
      "riskScore": number (0-100, where 100 is high risk/clickbait)
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        // CRITICAL FIX: Do NOT set responseMimeType: 'application/json' when using googleSearch.
        // It causes Error 400. We must parse the text manually.
        tools: [{ googleSearch: {} }],
      },
    });

    let text = response.text;
    if (!text) {
      throw new Error("No response from Gemini.");
    }

    // Clean up potential markdown code blocks if the model adds them despite instructions
    text = text.replace(/```json\n?|\n?```/g, '').trim();
    
    // Attempt to find the JSON object if there's extra conversational text
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
        text = jsonMatch[0];
    }

    let data: VideoMetadata;
    try {
        data = JSON.parse(text);
    } catch (e) {
        console.error("JSON Parse Error. Raw text:", text);
        throw new Error("Failed to parse analysis results. The model did not return valid JSON.");
    }
    
    // Add a placeholder thumbnail
    data.thumbnailUrl = `https://picsum.photos/seed/${encodeURIComponent(data.title || 'video')}/800/450`;
    
    // Attach original URL
    data.originalUrl = url;

    // Extract Grounding Chunks (Sources)
    // Cast to any to avoid TypeScript build errors if types are outdated
    const responseAny = response as any;
    const groundingChunks = responseAny.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources: Source[] = groundingChunks
      .map((chunk: any) => {
        if (chunk.web) {
            return { uri: chunk.web.uri, title: chunk.web.title };
        }
        return null;
      })
      .filter((s: Source | null): s is Source => s !== null);
    
    data.sources = sources;

    return data;
  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    // Enhance error message for the user
    const msg = error.message || "Failed to analyze URL.";
    if (msg.includes("400") || msg.includes("INVALID_ARGUMENT")) {
        throw new Error("API Config Error: Retrying deployment recommended. (Error 400)");
    }
    throw new Error(msg);
  }
};