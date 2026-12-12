
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Practice() {
  const [category, setCategory] = useState("HR");
  const [difficulty, setDifficulty] = useState("Beginner");
  const [count, setCount] = useState("5");

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [answer, setAnswer] = useState("");
  const [index, setIndex] = useState(0);

  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [evaluating, setEvaluating] = useState(false);

  const [evaluation, setEvaluation] = useState(null);
  const [message, setMessage] = useState("");

  async function startInterview() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          difficulty,
          count: Number(count),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Question generation failed.");
      }

      setQuestions(data.questions);
      setAnswers([]);
      setIndex(0);
      setAnswer("");
      setEvaluation(null);
      setCompleted(false);
      setStarted(true);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function submitAnswer() {
    if (!answer.trim()) {
      setMessage("Please write your answer first.");
      return;
    }

    const updatedAnswers = [
      ...answers,
      {
        question: questions[index],
        answer: answer.trim(),
      },
    ];

    setAnswers(updatedAnswers);
    setAnswer("");
    setMessage("");

    if (index < questions.length - 1) {
      setIndex(index + 1);
      return;
    }

    setEvaluating(true);

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          answers: updatedAnswers,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Evaluation failed.");
      }

      const report = data.evaluation;
      setEvaluation(report);

      const savedQuestions = updatedAnswers.map((item, i) => {
        const result = report.results?.[i] || {};

        return {
          question: item.question,
          answer: item.answer,
          score: result.score || 0,
          feedback: result.feedback || "",
          strengths: result.strengths || [],
          improvements: result.improvements || [],
          betterAnswer: result.betterAnswer || "",
          communicationTips: result.communicationTips || [],
        };
      });

      const saveResponse = await fetch("/api/interviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          difficulty,
          questions: savedQuestions,
          overallScore: report.overallScore || 0,
          overallFeedback: report.overallFeedback || "",
        }),
      });

      const saveData = await saveResponse.json();

      if (!saveResponse.ok) {
        setMessage(
          saveData.message || "Report ready, but interview could not be saved."
        );
      }

      setCompleted(true);
    } catch (error) {
      setMessage(error.message);
      setAnswers(updatedAnswers);
    } finally {
      setEvaluating(false);
    }
  }

  function restart() {
    setStarted(false);
    setCompleted(false);
    setQuestions([]);
    setAnswers([]);
    setAnswer("");
    setIndex(0);
    setEvaluation(null);
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-slate-100 p-5 md:p-10">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-indigo-800">
              InterviewIQ
            </h1>
            <p className="font-semibold text-slate-700">
              AI Mock Interview Practice
            </p>
          </div>

          <Link
            href="/dashboard"
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-bold text-slate-900 shadow hover:bg-slate-200"
          >
            Dashboard
          </Link>
        </div>

        {!started && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
            <h2 className="mb-2 text-3xl font-extrabold text-slate-900">
              Start Your Interview
            </h2>

            <p className="mb-7 font-medium text-slate-700">
              Choose your preferences and let AI generate interview questions.
            </p>

            <div className="grid gap-5 md:grid-cols-3">
              <div>
                <label className="mb-2 block font-bold text-blue-900">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border-2 border-blue-400 bg-blue-50 p-3 font-bold text-blue-900 outline-none focus:border-blue-700"
                >
                  <option>HR</option>
                  <option>Technical</option>
                  <option>Web Development</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-bold text-purple-900">
                  Difficulty
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full rounded-xl border-2 border-purple-400 bg-purple-50 p-3 font-bold text-purple-900 outline-none focus:border-purple-700"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-bold text-green-900">
                  Questions
                </label>
                <select
                  value={count}
                  onChange={(e) => setCount(e.target.value)}
                  className="w-full rounded-xl border-2 border-green-400 bg-green-50 p-3 font-bold text-green-900 outline-none focus:border-green-700"
                >
                  <option value="5">5 Questions</option>
                  <option value="10">10 Questions</option>
                  <option value="15">15 Questions</option>
                </select>
              </div>
            </div>

            {message && (
              <p className="mt-5 font-bold text-red-700">{message}</p>
            )}

            <button
              onClick={startInterview}
              disabled={loading}
              className="mt-7 w-full rounded-xl bg-indigo-700 p-4 text-lg font-extrabold text-white shadow-md hover:bg-indigo-800 disabled:opacity-60"
            >
              {loading ? "Generating Questions..." : "Generate Questions & Start"}
            </button>
          </div>
        )}

        {started && !completed && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
            <div className="mb-5 flex justify-between gap-3">
              <span className="font-bold text-indigo-800">
                {category} Interview
              </span>
              <span className="font-bold text-slate-700">
                Question {index + 1} of {questions.length}
              </span>
            </div>

            <div className="mb-8 h-3 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-indigo-700 transition-all"
                style={{
                  width: `${((index + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="mb-6 text-2xl font-extrabold text-slate-900">
              {questions[index]}
            </h2>

            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Write your interview answer here..."
              rows={7}
              className="w-full rounded-xl border-2 border-slate-300 bg-white p-4 font-medium text-slate-900 placeholder:text-slate-500 outline-none focus:border-indigo-600"
            />

            {message && (
              <p className="mt-3 font-bold text-red-700">{message}</p>
            )}

            <button
              onClick={submitAnswer}
              disabled={evaluating}
              className="mt-5 w-full rounded-xl bg-indigo-700 p-4 font-extrabold text-white hover:bg-indigo-800 disabled:opacity-60"
            >
              {evaluating
                ? "AI is evaluating your answers..."
                : index === questions.length - 1
                ? "Finish & Evaluate Interview"
                : "Next Question"}
            </button>
          </div>
        )}

        {evaluating && (
          <p className="mt-5 text-center font-bold text-indigo-800">
            AI is preparing your interview report. Please wait...
          </p>
        )}

        {completed && evaluation && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-8 text-center shadow-lg">
              <h2 className="text-3xl font-extrabold text-slate-900">
                Interview Report
              </h2>

              <div className="mx-auto my-6 flex h-36 w-36 items-center justify-center rounded-full border-8 border-indigo-600">
                <div>
                  <p className="text-4xl font-extrabold text-indigo-800">
                    {evaluation.overallScore ?? 0}
                  </p>
                  <p className="font-semibold text-slate-700">Out of 100</p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Overall Feedback
              </h3>
              <p className="mt-2 font-medium text-slate-700">
                {evaluation.overallFeedback}
              </p>

              {message && (
                <p className="mt-4 font-semibold text-orange-700">
                  {message}
                </p>
              )}
            </div>

            {evaluation.results?.map((result, i) => (
              <div key={i} className="rounded-2xl bg-white p-7 shadow">
                <h3 className="text-lg font-extrabold text-slate-900">
                  Q{i + 1}. {result.question}
                </h3>

                <p className="mt-3 font-extrabold text-indigo-800">
                  Score: {result.score}/100
                </p>

                <p className="mt-3 font-medium text-slate-700">
                  {result.feedback}
                </p>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <h4 className="font-extrabold text-green-800">Strengths</h4>
                    <ul className="ml-5 list-disc font-medium text-slate-700">
                      {result.strengths?.map((item, j) => (
                        <li key={j}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-orange-700">
                      Improvements
                    </h4>
                    <ul className="ml-5 list-disc font-medium text-slate-700">
                      {result.improvements?.map((item, j) => (
                        <li key={j}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-indigo-50 p-5">
                  <h4 className="font-extrabold text-indigo-900">
                    Better Sample Answer
                  </h4>
                  <p className="mt-2 font-medium text-slate-800">
                    {result.betterAnswer}
                  </p>
                </div>

                <div className="mt-4">
                  <h4 className="font-extrabold text-slate-900">
                    Communication Tips
                  </h4>
                  <ul className="ml-5 list-disc font-medium text-slate-700">
                    {result.communicationTips?.map((tip, j) => (
                      <li key={j}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            <button
              onClick={restart}
              className="w-full rounded-xl bg-indigo-700 p-4 font-extrabold text-white hover:bg-indigo-800"
            >
              Practice Again
            </button>

            <Link
              href="/dashboard"
              className="block rounded-xl bg-white p-4 text-center font-extrabold text-slate-900 shadow hover:bg-slate-200"
            >
              Back to Dashboard
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
