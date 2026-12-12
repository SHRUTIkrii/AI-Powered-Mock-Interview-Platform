
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "../../../../lib/db";
import Interview from "../../../../models/Interview";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid interview ID." },
        { status: 400 }
      );
    }

    await connectDB();

    const interview = await Interview.findById(id).lean();

    if (!interview) {
      return NextResponse.json(
        { message: "Interview not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      interview,
    });
  } catch (error) {
    console.error("GET INTERVIEW ERROR:", error);

    return NextResponse.json(
      { message: "Could not fetch interview details." },
      { status: 500 }
    );
  }
}
