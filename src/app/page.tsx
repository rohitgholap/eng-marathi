"use client";

import { useState } from "react";

export default function Home() {
  const [english, setEnglish] = useState("");
  const [marathi, setMarathi] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleTranslate() {
    if (!english.trim()) return;

    setLoading(true);
    setError("");
    setMarathi("");

    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: english }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Translation failed");
        return;
      }

      setMarathi(data.translatedText);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
      <main className="w-full max-w-2xl px-6 py-12">
        <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          English to Marathi Translator
        </h1>
        <p className="mb-8 text-zinc-500 dark:text-zinc-400">
          Type an English sentence and get the Marathi translation.
        </p>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="english"
              className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              English
            </label>
            <textarea
              id="english"
              rows={4}
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500"
              placeholder="Enter your English sentence here..."
              value={english}
              onChange={(e) => setEnglish(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleTranslate();
                }
              }}
            />
          </div>

          <button
            onClick={handleTranslate}
            disabled={loading || !english.trim()}
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Translating..." : "Translate"}
          </button>

          {error && (
            <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </p>
          )}

          {marathi && (
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Marathi (मराठी)
              </label>
              <div className="rounded-lg border border-zinc-300 bg-zinc-100 px-4 py-3 text-lg text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
                {marathi}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
