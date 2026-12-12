
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardClient() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInterviews() {
      try {
        const response = await fetch("/api/interviews");
        const data = await response.json();

        if (response.ok) {
          setInterviews(data.interviews || []);
        }
      } catch (error) {
        console.error("INTERVIEW FETCH ERROR:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchInterviews();
  }, []);

  const totalInterviews = interviews.length;

  const averageScore =
    totalInterviews > 0
      ? Math.round(
          interviews.reduce(
            (total, item) => total + (Number(item.overallScore) || 0),
            0
          ) / totalInterviews
        )
      : 0;

  const tabs = ["Overview", "Practice Interview", "Interview History", "Profile"];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-blue-700">
            InterviewIQ
          </Link>

          <Link
            href="/practice"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700"
          >
            Start Interview
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Welcome to InterviewIQ!
          </h1>
          <p className="text-slate-500 mt-2">
            Practice interviews and improve your confidence with AI.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 rounded-xl font-semibold transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-blue-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Overview" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-slate-500">Total Interviews</p>
                <h2 className="text-3xl font-bold text-blue-700 mt-2">
                  {loading ? "..." : totalInterviews}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-slate-500">Completed Interviews</p>
                <h2 className="text-3xl font-bold text-green-600 mt-2">
                  {loading ? "..." : totalInterviews}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-slate-500">Average Score</p>
                <h2 className="text-3xl font-bold text-purple-700 mt-2">
                  {loading ? "..." : `${averageScore}/100`}
                </h2>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 mt-8 shadow-sm">
              <h2 className="text-xl font-bold text-slate-800">
                Start Your AI Mock Interview
              </h2>
              <p className="text-slate-500 mt-2">
                Choose your category and difficulty level to begin practicing.
              </p>
              <Link
                href="/practice"
                className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
              >
                Practice Now
              </Link>
            </div>
          </>
        )}

        {activeTab === "Practice Interview" && (
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800">
              AI Mock Interview Practice
            </h2>
            <p className="text-slate-500 mt-3">
              Generate interview questions and get AI-powered feedback on your
              answers.
            </p>
            <Link
              href="/practice"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
            >
              Start Practicing
            </Link>
          </div>
        )}

        {activeTab === "Interview History" && (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-5">
              Interview History
            </h2>

            {loading ? (
              <p className="text-slate-500">Loading interviews...</p>
            ) : interviews.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
                <h3 className="text-xl font-bold text-slate-700">
                  No interviews found
                </h3>
                <p className="text-slate-500 mt-2">
                  Complete an interview to see your history here.
                </p>
                <Link
                  href="/practice"
                  className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-xl"
                >
                  Start Interview
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {interviews.map((item) => (
                  <div
                    key={item._id}
                    className="bg-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">
                        {item.category} Interview
                      </h3>
                      <p className="text-slate-500 mt-1">
                        Difficulty: {item.difficulty}
                      </p>
                      <p className="text-sm text-slate-400 mt-1">
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString()
                          : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-5">
                      <p className="font-bold text-blue-700">
                        {item.overallScore || 0}/100
                      </p>
                      <Link
                        href={`/history/${item._id}`}
                        className="bg-blue-600 text-white px-5 py-3 rounded-xl"
                      >
                        View Report
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "Profile" && (
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800">
              Guest Profile
            </h2>
            <p className="text-slate-500 mt-3">
              You are currently using InterviewIQ without an account.
            </p>
            <p className="text-slate-500 mt-2">
              You can start practicing without logging in.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
