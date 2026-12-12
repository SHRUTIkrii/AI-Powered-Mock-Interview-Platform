
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function InterviewDetails() {
  const { id } = useParams();

  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchInterview() {
      try {
        const response = await fetch(`/api/interviews/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Interview not found.");
        }

        setInterview(data.interview);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchInterview();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading interview report...
      </div>
    );
  }

  if (error || !interview) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-600">
          {error || "Interview not found."}
        </p>

        <Link href="/history" className="text-blue-600 underline">
          Back to History
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="max-w-4xl mx-auto">

        <Link
          href="/history"
          className="text-blue-600 font-semibold hover:underline"
        >
          ← Back to Interview History
        </Link>

        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mt-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Interview Report
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-slate-500">Category</p>
              <p className="font-bold text-slate-800">
                {interview.category}
              </p>
            </div>

            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-sm text-slate-500">Difficulty</p>
              <p className="font-bold text-slate-800">
                {interview.difficulty}
              </p>
            </div>

            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-sm text-slate-500">Overall Score</p>
              <p className="text-2xl font-bold text-green-700">
                {interview.overallScore}/100
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="font-semibold text-slate-800">
              Overall Feedback
            </p>
            <p className="text-slate-600 mt-2">
              {interview.overallFeedback || "No feedback available."}
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-5">
          Question-wise Evaluation
        </h2>

        <div className="space-y-5">
          {interview.questions?.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm p-6"
            >
              <h3 className="font-bold text-lg text-slate-800">
                Question {index + 1}: {item.question}
              </h3>

              <div className="mt-4">
                <p className="font-semibold text-slate-700">
                  Your Answer
                </p>
                <p className="text-slate-600 mt-1 whitespace-pre-wrap">
                  {item.answer || "No answer submitted."}
                </p>
              </div>

              <p className="mt-4 font-bold text-blue-700">
                Score: {item.score}/100
              </p>

              <div className="mt-3">
                <p className="font-semibold text-slate-700">
                  Feedback
                </p>
                <p className="text-slate-600 mt-1">
                  {item.feedback || "No feedback available."}
                </p>
              </div>

              {item.strengths?.length > 0 && (
                <div className="mt-4">
                  <p className="font-semibold text-green-700">
                    Strengths
                  </p>
                  <ul className="list-disc pl-5 text-slate-600 mt-1">
                    {item.strengths.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.improvements?.length > 0 && (
                <div className="mt-4">
                  <p className="font-semibold text-orange-700">
                    Areas to Improve
                  </p>
                  <ul className="list-disc pl-5 text-slate-600 mt-1">
                    {item.improvements.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.betterAnswer && (
                <div className="mt-4 bg-blue-50 rounded-xl p-4">
                  <p className="font-semibold text-blue-800">
                    Sample Improved Answer
                  </p>
                  <p className="text-slate-700 mt-2 whitespace-pre-wrap">
                    {item.betterAnswer}
                  </p>
                </div>
              )}

              {item.communicationTips?.length > 0 && (
                <div className="mt-4">
                  <p className="font-semibold text-purple-700">
                    Communication Tips
                  </p>
                  <ul className="list-disc pl-5 text-slate-600 mt-1">
                    {item.communicationTips.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
