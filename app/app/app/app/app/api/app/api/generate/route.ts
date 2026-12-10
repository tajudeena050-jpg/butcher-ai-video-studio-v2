import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const video = formData.get("video");
    const prompt = String(formData.get("prompt") || "");

    if (!(video instanceof File)) {
      return NextResponse.json(
        { error: "Please upload a video." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const uploaded = await ai.files.upload({
      file: video,
      config: { mimeType: video.type || "video/mp4" },
    });

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { fileData: { fileUri: uploaded.uri!, mimeType: uploaded.mimeType! } },
            {
              text: `Analyze this video and create a professional editing blueprint.
User instructions: ${prompt}
Return JSON with: concept, mood, format, timeline (array of timestamps and editing instructions), captions, exportSettings, and notes.
Do not claim to have rendered or edited the video.`,
            },
          ],
        },
      ],
      config: { responseMimeType: "application/json" },
    });

    return NextResponse.json({
      plan: JSON.parse(result.text || "{}"),
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Video analysis failed. Check the server logs." },
      { status: 500 }
    );
  }
}
