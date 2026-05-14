import { useState } from "react";
import type { View } from "../MCPDashboard";

interface HomeViewProps {
  setActiveView: (v: View) => void;
  mcpConnected: "connecting" | "connected" | "error";
  mcpUrl: string;
}

const quickActions = [
  {
    view: "chat" as View,
    title: "Ask AI Assistant",
    desc: "Chat with your project context loaded",
    icon: "💬",
    color: "from-blue-600/20 to-blue-800/20 border-blue-500/30 hover:border-blue-400/50",
    badge: "Try it",
  },
  {
    view: "submission" as View,
    title: "Craft Submission",
    desc: "Write a winning hackathon submission",
    icon: "✍️",
    color: "from-purple-600/20 to-purple-800/20 border-purple-500/30 hover:border-purple-400/50",
    badge: "New",
  },
  {
    view: "hackathon" as View,
    title: "Browse Hackathons",
    desc: "Find the best tracks for your project",
    icon: "🏆",
    color: "from-amber-600/20 to-orange-800/20 border-amber-500/30 hover:border-amber-400/50",
    badge: null,
  },
  {
    view: "project" as View,
    title: "My Project",
    desc: "Review and update your project details",
    icon: "🚀",
    color: "from-green-600/20 to-emerald-800/20 border-green-500/30 hover:border-green-400/50",
    badge: null,
  },
];

const mcpTools = [
  { name: "submit_project", desc: "Submit your project to a hackathon" },
  { name: "get_hackathon_info", desc: "Fetch details about any hackathon" },
  { name: "suggest_tracks", desc: "AI-powered track recommendations" },
  { name: "check_submission", desc: "Validate your submission completeness" },
  { name: "rewrite_tagline", desc: "Improve your project tagline" },
  { name: "list_prizes", desc: "Summarize prizes and bounties" },
];

const steps = [
  { num: "1", title: "Generate API Key", desc: "Go to Account Settings → MCP tab and click Generate API key." },
  { num: "2", title: "Configure AI Tool", desc: "Paste the configuration into Claude Code, Cursor, or Codex." },
  { num: "3", title: "Open Your Project", desc: "Navigate to your project directory in your editor." },
  { num: "4", title: "Start Prompting", desc: "Ask your AI tool to help write, review, and submit your hackathon project." },
];

export default function HomeView({ setActiveView, mcpConnected, mcpUrl }: HomeViewProps) {
  const [configTab, setConfigTab] = useState<"claude" | "cursor" | "codex">("claude");
  const [copied, setCopied] = useState(false);

  const configs: Record<string, string> = {
    claude: `claude mcp add devfolio \\\n  --transport http \\\n  --url "${mcpUrl}"`,
    cursor: JSON.stringify({
      mcpServers: {
        devfolio: {
          type: "http",
          url: mcpUrl,
        },
      },
    }, null, 2),
    codex: `codex mcp connect \\\n  --name devfolio \\\n  --url "${mcpUrl}"`,
  };

  const copyConfig = () => {
    navigator.clipboard.writeText(configs[configTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900/40 via-[#13131a] to-purple-900/30 border border-white/10 p-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-4">
            <div className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border ${
              mcpConnected === "connected"
                ? "bg-green-500/10 border-green-500/30 text-green-300"
                : mcpConnected === "connecting"
                ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-300"
                : "bg-red-500/10 border-red-500/30 text-red-300"
            }`}>
              <div className={`w-1.5 h-1.5 rounded-full ${
                mcpConnected === "connected" ? "bg-green-400 animate-pulse" :
                mcpConnected === "connecting" ? "bg-yellow-400 animate-pulse" :
                "bg-red-400"
              }`} />
              {mcpConnected === "connected" ? "MCP Server Connected" :
               mcpConnected === "connecting" ? "Connecting to MCP…" :
               "Connection Failed"}
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">
            Devfolio MCP Dashboard
          </h1>
          <p className="text-white/60 max-w-xl leading-relaxed">
            Connect your AI coding tools to Devfolio's hackathon platform. Let AI understand your codebase and help you craft winning submissions, discover prize tracks, and submit with confidence.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={() => setActiveView("chat")}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
            >
              Open AI Assistant →
            </button>
            <button
              onClick={() => setActiveView("submission")}
              className="px-5 py-2.5 bg-white/10 hover:bg-white/15 text-white rounded-xl text-sm font-semibold transition-all border border-white/10"
            >
              Craft Submission
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {quickActions.map((action) => (
            <button
              key={action.view}
              onClick={() => setActiveView(action.view)}
              className={`relative bg-gradient-to-br ${action.color} border rounded-xl p-5 text-left transition-all duration-200 hover:scale-[1.01]`}
            >
              {action.badge && (
                <span className="absolute top-3 right-3 text-[10px] bg-blue-500/30 text-blue-300 px-2 py-0.5 rounded-full font-medium">
                  {action.badge}
                </span>
              )}
              <div className="text-2xl mb-3">{action.icon}</div>
              <h3 className="text-white font-semibold text-sm mb-1">{action.title}</h3>
              <p className="text-white/50 text-xs">{action.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* MCP Setup */}
        <div className="bg-[#13131a] border border-white/10 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold text-white">Setup Configuration</h2>
            <p className="text-xs text-white/40 mt-0.5">Add Devfolio MCP to your AI tool</p>
          </div>
          <div className="p-5">
            <div className="flex gap-1 mb-4 bg-white/5 rounded-lg p-1">
              {(["claude", "cursor", "codex"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setConfigTab(tab)}
                  className={`flex-1 text-xs py-1.5 rounded-md font-medium capitalize transition-all ${
                    configTab === tab
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-white/50 hover:text-white/70"
                  }`}
                >
                  {tab === "claude" ? "Claude Code" : tab === "cursor" ? "Cursor" : "Codex"}
                </button>
              ))}
            </div>
            <div className="relative bg-black/40 rounded-lg p-4 font-mono text-xs text-green-300 leading-relaxed border border-white/5">
              <pre className="whitespace-pre-wrap break-all">{configs[configTab]}</pre>
              <button
                onClick={copyConfig}
                className="absolute top-2.5 right-2.5 p-1.5 bg-white/10 hover:bg-white/20 rounded-md transition-colors"
              >
                {copied ? (
                  <svg className="w-3.5 h-3.5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* MCP Tools */}
        <div className="bg-[#13131a] border border-white/10 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold text-white">Available MCP Tools</h2>
            <p className="text-xs text-white/40 mt-0.5">Tools exposed by the Devfolio MCP server</p>
          </div>
          <div className="p-4 space-y-2">
            {mcpTools.map((tool) => (
              <div
                key={tool.name}
                className="flex items-start gap-3 p-3 rounded-lg bg-white/3 hover:bg-white/5 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                <div>
                  <code className="text-xs text-blue-300 font-mono">{tool.name}</code>
                  <p className="text-xs text-white/50 mt-0.5">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="bg-[#13131a] border border-white/10 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10">
          <h2 className="text-sm font-semibold text-white">How It Works</h2>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-5 left-full w-full h-px bg-white/10 z-0" />
              )}
              <div className="relative z-10 flex flex-col gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                  <span className="text-blue-300 font-bold text-sm">{step.num}</span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                  <p className="text-xs text-white/50 mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MCP URL */}
      <div className="bg-[#13131a] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
          <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">MCP Server Endpoint</span>
        </div>
        <div className="font-mono text-xs text-green-300 bg-black/30 rounded-lg px-4 py-3 border border-white/5 break-all">
          {mcpUrl}
        </div>
        <p className="text-xs text-white/30 mt-2">
          This is your personal MCP endpoint. Keep your API key secure and private.
        </p>
      </div>
    </div>
  );
}
