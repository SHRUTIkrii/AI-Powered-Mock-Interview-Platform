
import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import Interview from "../../../models/Interview";

export async function GET() {
  try {
    await connectDB();

    const interviews = await Interview.find({})
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      interviews,
    });
  } catch (error) {
    console.error("GET INTERVIEWS ERROR:", error);

    return NextResponse.json(
      { message: "Could not fetch interviews." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.category || !body.difficulty) {
      return NextResponse.json(
        { message: "Category and difficulty are required." },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.questions) || body.questions.length === 0) {
      return NextResponse.json(
        { message: "Interview questions are required." },
        { status: 400 }
      );
    }

    await connectDB();

    const interview = await Interview.create({
      category: body.category,
      difficulty: body.difficulty,
      questions: body.questions,
      overallScore: Number(body.overallScore) || 0,
      overallFeedback: body.overallFeedback || "",
      status: "Completed",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Interview saved successfully.",
        interview,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("SAVE INTERVIEW ERROR:", error);

    return NextResponse.json(
      { message: "Could not save interview." },
      { status: 500 }
    );
  }
}
