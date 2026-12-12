
import mongoose from "mongoose";

const InterviewSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      required: true,
    },

    questions: [
      {
        question: {
          type: String,
          required: true,
        },
        answer: {
          type: String,
          default: "",
        },
        score: {
          type: Number,
          default: 0,
        },
        feedback: {
          type: String,
          default: "",
        },
        strengths: {
          type: [String],
          default: [],
        },
        improvements: {
          type: [String],
          default: [],
        },
        betterAnswer: {
          type: String,
          default: "",
        },
        communicationTips: {
          type: [String],
          default: [],
        },
      },
    ],

    overallScore: {
      type: Number,
      default: 0,
    },

    overallFeedback: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      default: "Completed",
    },
  },
  {
    timestamps: true,
  }
);

const Interview =
  mongoose.models.Interview ||
  mongoose.model("Interview", InterviewSchema);

export default Interview;
