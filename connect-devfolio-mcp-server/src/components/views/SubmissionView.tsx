import { useState } from "react";

const prompts = [
  "Submit my project to Devfolio.",
  "Suggest the best prize tracks for my project.",
  "Rewrite my tagline to be clearer and more judge-friendly.",
  "Check whether my submission is missing anything important.",
  "Summarize the prizes for this hackathon.",
  "Write a compelling project description under 150 words.",
  "What technologies should I highlight in my submission?",
  "Generate a list of project features for the submission form.",
];

const fields = [
  { id: "name", label: "Project Name", placeholder: "e.g. EcoChain — Carbon Footprint Tracker", type: "input" },
  { id: "tagline", label: "Tagline", placeholder: "One-sentence pitch (max 100 chars)", type: "input" },
  { id: "description", label: "Description", placeholder: "Describe what you built, how it works, and why it matters…", type: "textarea" },
  { id: "tech", label: "Tech Stack", placeholder: "e.g. React, Solidity, IPFS, Chainlink", type: "input" },
  { id: "github", label: "GitHub URL", placeholder: "https://github.com/username/repo", type: "input" },
  { id: "demo", label: "Demo URL", placeholder: "https://yourapp.vercel.app", type: "input" },
  { id: "video", label: "Video URL", placeholder: "https://youtube.com/watch?v=...", type: "input" },
];

export default function SubmissionView() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const handleChange = (id: string, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const completedFields = fields.filter((f) => formData[f.id]?.trim()).length;
  const pct = Math.round((completedFields / fields.length) * 100);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Submission Helper</h1>
        <p className="text-white/50 text-sm mt-1">
          Fill in your project details. Use the AI prompt suggestions below to improve each field with Devfolio MCP.
        </p>
      </div>

      {/* Progress */}
      <div className="bg-[#13131a] border border-white/10 rounded-xl p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-white font-medium">Submission Progress</span>
          <span className="text-sm text-blue-300 font-bold">{pct}%</span>
        </div>
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="text-xs text-white/40 mt-2">{completedFields} of {fields.length} fields completed</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-[#13131a] border border-white/10 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/10">
              <h2 className="text-sm font-semibold text-white">Project Details</h2>
            </div>
            <div className="p-5 space-y-4">
              {fields.map((field) => (
                <div key={field.id}>
                  <label className="block text-xs font-medium text-white/60 mb-1.5">
                    {field.label}
                    {formData[field.id]?.trim() && (
                      <span className="ml-2 text-green-400">✓</span>
                    )}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      rows={4}
                      value={formData[field.id] || ""}
                      onChange={(e) => handleChange(field.id, e.target.value)}
                      placeholder={field.placeholder}
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50 resize-none transition-colors"
                    />
                  ) : (
                    <input
                      type="text"
                      value={formData[field.id] || ""}
                      onChange={(e) => handleChange(field.id, e.target.value)}
                      placeholder={field.placeholder}
                      className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50 transition-colors"
                    />
                  )}
                </div>
              ))}
              <button
                onClick={handleSave}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
              >
                {saved ? (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Saved!
                  </>
                ) : (
                  "Save Submission Draft"
                )}
              </button>
            </div>
          </div>
        </div>

        {/* AI Prompts */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#13131a] border border-white/10 rounded-xl overflow-hidden sticky top-4">
            <div className="px-5 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white">AI Prompt Suggestions</span>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full">MCP</span>
              </div>
              <p className="text-xs text-white/40 mt-0.5">Use these with your connected AI tool</p>
            </div>
            <div className="p-4 space-y-2">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => {
                    setSelectedPrompt(prompt);
                    navigator.clipboard.writeText(prompt);
                  }}
                  className={`w-full text-left p-3 rounded-lg text-xs transition-all border ${
                    selectedPrompt === prompt
                      ? "bg-blue-600/20 border-blue-500/40 text-blue-200"
                      : "bg-white/3 border-white/5 text-white/60 hover:bg-white/7 hover:text-white/80 hover:border-white/15"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <svg className="w-3 h-3 mt-0.5 flex-shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                    "{prompt}"
                  </div>
                </button>
              ))}
            </div>
            {selectedPrompt && (
              <div className="px-4 pb-4">
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-xs text-green-300 flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied to clipboard! Paste into your AI tool.
                </div>
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-amber-400">💡</span>
              <span className="text-xs font-semibold text-amber-300">Submission Tips</span>
            </div>
            <ul className="space-y-1.5 text-xs text-white/50">
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 mt-0.5">•</span>
                Keep your tagline under 100 characters and action-oriented
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 mt-0.5">•</span>
                Mention the problem, solution, and impact in your description
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 mt-0.5">•</span>
                A working demo link dramatically improves your judging score
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 mt-0.5">•</span>
                Apply to multiple prize tracks if you're eligible
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
