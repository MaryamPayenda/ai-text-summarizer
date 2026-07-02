"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSummarize() {
    if (!text) return;

    setLoading(true);

    const response = await fetch("/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    setSummary(data.summary);
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        AI Text Summarizer
      </h1>
      <p className="text-gray-500 mb-8">
        Paste any text and get a short summary instantly
      </p>

      <div className="w-full max-w-2xl flex flex-col gap-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-48 p-4 rounded-xl border border-gray-300 bg-white text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Paste your text here..."
        />

        <button
          onClick={handleSummarize}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          {loading ? "Summarizing..." : "Summarize"}
        </button>

        <div className="w-full min-h-24 p-4 rounded-xl border border-gray-300 bg-white text-gray-800">
          {summary ? (
            <p>{summary}</p>
          ) : (
            <p className="text-gray-400">Your summary will appear here...</p>
          )}
        </div>
      </div>
    </main>
  );
}
