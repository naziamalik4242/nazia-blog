import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    // Yahan aap apni AI logic (Gemini/OpenAI SDK) add karein
    const generatedContent = `AI generated content for: ${prompt}`;

    return NextResponse.json({ content: generatedContent });
  } catch (error) {
    return NextResponse.json({ error: "AI generation failed" }, { status: 500 });
  }
}