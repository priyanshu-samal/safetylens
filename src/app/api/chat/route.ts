import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    // Directly call generateContent on client.models
    const result = await client.models.generateContent({
      model: "gemini-2.5-flash", // or use "gemini-pro" if your key is old
      contents: prompt,
    });

    // `result.text` contains the generated text
    const text = result.text;

    return NextResponse.json({ response: text });
  } catch (error) {
    console.error("Gemini API error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
