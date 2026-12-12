"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HistoryPage() {
  const router = useRouter();

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHistory() {
      try {
        const response = await fetch("/api/interviews");
        const data = await response.json();

        if (response.status === 401) {
          router.push("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Could not load history.");
        }

        setInterviews(data.interviews || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading interview history...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/dashboard"
          className="text-blue-600 font-semibold hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <h1 className="text-3xl font-bold text-slate-800 mt-6">
          Interview History
        </h1>

        <p className="text-slate-500 mt-2">
          View your previous mock interview reports.
        </p>

        {error && (
          <p className="mt-6 text-red-600">{error}</p>
        )}

        {!error && interviews.length === 0 && (
          <div className="bg-white rounded-2xl p-8 text-center mt-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800">
              No interviews yet
            </h2>
            <p className="text-slate-500 mt-2">
              Complete your first mock interview to see your report here.
            </p>
            <Link
              href="/practice"
              className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
            >
              Start Practicing
            </Link>
          </div>
        )}

        <div className="grid gap-5 mt-8">
          {interviews.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    {item.category} Interview
                  </h2>
                  <p className="text-slate-500 mt-1">
                    Difficulty: {item.difficulty}
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString()
                      : ""}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-700">
                      {item.overallScore ?? 0}/100
                    </p>
                    <p className="text-xs text-slate-500">Overall Score</p>
                  </div>

                  <Link
                    href={`/history/${item._id}`}
                    className="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700"
                  >
                    View Report
                  </Link>
                </div>
              </div>

              <p className="text-sm text-slate-600 mt-4">
                {item.questions?.length || 0} questions completed
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}