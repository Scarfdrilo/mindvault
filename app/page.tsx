"use client";

import { useState, useEffect } from "react";

interface Thought {
  id: string;
  content: string;
  timestamp: Date;
  mood?: string;
}

export default function MindVault() {
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [currentThought, setCurrentThought] = useState("");
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [view, setView] = useState<"write" | "vault">("write");
  const [isLoaded, setIsLoaded] = useState(false);

  const moods = [
    { emoji: "⚡", label: "Energized" },
    { emoji: "🎯", label: "Focused" },
    { emoji: "💭", label: "Reflective" },
    { emoji: "🌊", label: "Calm" },
    { emoji: "🔥", label: "Driven" },
  ];

  useEffect(() => {
    const saved = localStorage.getItem("mindvault-thoughts");
    if (saved) {
      setThoughts(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("mindvault-thoughts", JSON.stringify(thoughts));
    }
  }, [thoughts, isLoaded]);

  const saveThought = () => {
    if (!currentThought.trim()) return;

    const newThought: Thought = {
      id: Date.now().toString(),
      content: currentThought,
      timestamp: new Date(),
      mood: selectedMood || undefined,
    };

    setThoughts([newThought, ...thoughts]);
    setCurrentThought("");
    setSelectedMood(null);
  };

  const deleteThought = (id: string) => {
    setThoughts(thoughts.filter((t) => t.id !== id));
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-white/20">
      {/* Subtle gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#111] to-[#0a0a0a]" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/20 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-extralight tracking-tight mb-1">
                MindVault
              </h1>
              <p className="text-zinc-500 text-sm font-light tracking-wide">
                Where great minds capture clarity
              </p>
            </div>
            <div className="flex gap-1 p-1 bg-zinc-900/50 rounded-full border border-zinc-800/50">
              <button
                onClick={() => setView("write")}
                className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-300 ${
                  view === "write"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Write
              </button>
              <button
                onClick={() => setView("vault")}
                className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-300 ${
                  view === "vault"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Vault
                {thoughts.length > 0 && (
                  <span className="ml-1.5 text-[10px] opacity-60">
                    {thoughts.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Write View */}
        {view === "write" && (
          <div className="animate-in fade-in duration-500">
            {/* Mood selector */}
            <div className="mb-8">
              <p className="text-zinc-500 text-xs uppercase tracking-widest mb-4">
                Current state
              </p>
              <div className="flex gap-2">
                {moods.map((mood) => (
                  <button
                    key={mood.label}
                    onClick={() =>
                      setSelectedMood(
                        selectedMood === mood.emoji ? null : mood.emoji
                      )
                    }
                    className={`px-4 py-2 rounded-full text-sm transition-all duration-300 border ${
                      selectedMood === mood.emoji
                        ? "bg-white text-black border-white"
                        : "border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-white"
                    }`}
                  >
                    <span className="mr-1.5">{mood.emoji}</span>
                    <span className="font-light">{mood.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main input */}
            <div className="relative">
              <textarea
                value={currentThought}
                onChange={(e) => setCurrentThought(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full h-64 bg-transparent text-xl font-light leading-relaxed placeholder:text-zinc-700 focus:outline-none resize-none"
                autoFocus
              />

              {/* Character count & save */}
              <div className="flex items-center justify-between pt-6 border-t border-zinc-900">
                <span className="text-zinc-600 text-xs font-mono">
                  {currentThought.length} characters
                </span>
                <button
                  onClick={saveThought}
                  disabled={!currentThought.trim()}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    currentThought.trim()
                      ? "bg-white text-black hover:bg-zinc-200 hover:scale-105"
                      : "bg-zinc-900 text-zinc-600 cursor-not-allowed"
                  }`}
                >
                  Save to Vault
                </button>
              </div>
            </div>

            {/* Quote */}
            <div className="mt-16 pt-8 border-t border-zinc-900/50">
              <p className="text-zinc-600 text-sm italic font-light">
                "The faintest ink is more powerful than the strongest memory."
              </p>
              <p className="text-zinc-700 text-xs mt-2">— Chinese Proverb</p>
            </div>
          </div>
        )}

        {/* Vault View */}
        {view === "vault" && (
          <div className="animate-in fade-in duration-500">
            {thoughts.length === 0 ? (
              <div className="text-center py-24">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-zinc-900 flex items-center justify-center">
                  <span className="text-2xl">🔐</span>
                </div>
                <h3 className="text-xl font-light mb-2">Your vault is empty</h3>
                <p className="text-zinc-500 text-sm">
                  Start capturing your thoughts
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {thoughts.map((thought, index) => (
                  <article
                    key={thought.id}
                    className="group p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 hover:border-zinc-700/50 transition-all duration-300"
                    style={{
                      animationDelay: `${index * 50}ms`,
                    }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {thought.mood && (
                          <span className="text-lg">{thought.mood}</span>
                        )}
                        <time className="text-zinc-500 text-xs font-mono">
                          {formatDate(thought.timestamp)}
                        </time>
                      </div>
                      <button
                        onClick={() => deleteThought(thought.id)}
                        className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 transition-all duration-200 text-xs"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="text-zinc-200 font-light leading-relaxed whitespace-pre-wrap">
                      {thought.content}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Minimal footer */}
      <footer className="fixed bottom-0 left-0 right-0 py-4 text-center">
        <p className="text-zinc-800 text-xs font-light tracking-widest">
          MINDVAULT
        </p>
      </footer>
    </div>
  );
}
