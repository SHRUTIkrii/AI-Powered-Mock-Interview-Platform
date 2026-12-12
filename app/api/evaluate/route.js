
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request) {
  try {
    const { category, answers } = await request.json();

    if (!Array.isArray(answers) || answers.length === 0) {
      return NextResponse.json(
        { message: "Interview answers are required." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { message: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: `
        You are a professional interview evaluator.

        Category: ${category || "General"}

        Evaluate these interview answers:
        ${JSON.stringify(answers)}

        Return ONLY valid JSON in this format:
        {
          "overallScore": 75,
          "overallFeedback": "Overall performance feedback",
          "results": [
            {
              "question": "Interview question",
              "score": 75,
              "feedback": "Feedback",
              "strengths": ["Strength 1", "Strength 2"],
              "improvements": ["Improvement 1"],
              "betterAnswer": "An improved sample answer",
              "communicationTips": ["Tip 1"]
            }
          ]
        }

        Score each answer from 0 to 100.
        Be fair, encouraging and constructive.
        Include one result for every submitted answer.
      `,
      config: {
        responseMimeType: "application/json",
      },
    });

    const evaluation = JSON.parse(response.text);

    return NextResponse.json({
      success: true,
      evaluation,
    });
  } catch (error) {
    console.error("EVALUATION ERROR:", error);

    return NextResponse.json(
      { message: "AI evaluation failed. Please try again." },
      { status: 500 }
    );
  }
}
