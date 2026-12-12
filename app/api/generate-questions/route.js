
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request) {
  try {
    const { category, difficulty, count = 10 } =
      await request.json();

    if (!category || !difficulty) {
      return NextResponse.json(
        { message: "Category and difficulty are required." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: `
        Generate ${Math.min(Number(count) || 10, 15)}
        unique interview questions.

        Category: ${category}
        Difficulty: ${difficulty}

        Questions must be relevant, professional,
        clear and suitable for a mock interview.

        Return ONLY JSON in this format:
        {
          "questions": [
            "Question 1",
            "Question 2"
          ]
        }
      `,
      config: {
        responseMimeType: "application/json",
      },
    });

    const result = JSON.parse(response.text);

    if (!Array.isArray(result.questions) ||
        result.questions.length === 0) {
      throw new Error("No questions generated.");
    }

    return NextResponse.json({
      success: true,
      questions: result.questions,
    });

  } catch (error) {
    console.error("QUESTION GENERATION ERROR:", error);

    return NextResponse.json(
      { message: "Could not generate questions. Please try again." },
      { status: 500 }
    );
  }
}
