import { useState } from "react";

const hackathons = [
  {
    id: 1,
    name: "ETHIndia 2025",
    org: "Devfolio × ETHGlobal",
    status: "open",
    deadline: "Dec 15, 2025",
    prizes: "$200,000",
    participants: "12,400+",
    tags: ["Web3", "DeFi", "NFT", "DAO"],
    desc: "India's largest Ethereum hackathon. Build decentralized applications on Ethereum and its Layer 2s.",
    tracks: ["DeFi", "NFT & Gaming", "Infrastructure", "Public Goods", "DAO & Governance"],
  },
  {
    id: 2,
    name: "Build with Base",
    org: "Base × Devfolio",
    status: "open",
    deadline: "Jan 20, 2026",
    prizes: "250 ETH",
    participants: "8,200+",
    tags: ["Base", "L2", "Onchain"],
    desc: "The biggest onchain buildathon ever. Build on Base and bring a billion users onchain.",
    tracks: ["Consumer Apps", "DeFi", "Creator Tools", "Social"],
  },
  {
    id: 3,
    name: "InOut 11.0",
    org: "Devfolio",
    status: "upcoming",
    deadline: "Feb 28, 2026",
    prizes: "$50,000",
    participants: "3,000+",
    tags: ["Open Innovation", "Social Impact", "EdTech"],
    desc: "India's community hackathon where the best ideas come to life over 36 hours of non-stop hacking.",
    tracks: ["Open Innovation", "Social Impact", "EdTech", "HealthTech", "FinTech"],
  },
  {
    id: 4,
    name: "Unfold 2025",
    org: "CoinDCX × Devfolio",
    status: "ended",
    deadline: "Nov 10, 2025",
    prizes: "$100,000",
    participants: "9,000+",
    tags: ["Multi-chain", "Web3", "IRL"],
    desc: "India's largest multi-chain IRL hackathon. Build across Ethereum, Solana, and Cosmos ecosystems.",
    tracks: ["Interoperability", "DeFi", "Gaming", "Infrastructure"],
  },
];

const statusStyles: Record<string, string> = {
  open: "bg-green-500/15 text-green-300 border-green-500/30",
  upcoming: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  ended: "bg-white/10 text-white/40 border-white/10",
};

const statusLabels: Record<string, string> = {
  open: "🟢 Open",
  upcoming: "🔵 Upcoming",
  ended: "⚫ Ended",
};

export default function HackathonView() {
  const [filter, setFilter] = useState<"all" | "open" | "upcoming" | "ended">("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filtered = hackathons.filter((h) => filter === "all" || h.status === filter);


  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Hackathons</h1>
        <p className="text-white/50 text-sm mt-1">
          Browse active hackathons on Devfolio. Use the AI assistant to find the best tracks for your project.
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {(["all", "open", "upcoming", "ended"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-all border ${
              filter === f
                ? "bg-blue-600 border-blue-500 text-white"
                : "bg-white/5 border-white/10 text-white/50 hover:text-white hover:border-white/20"
            }`}
          >
            {f === "all" ? "All Hackathons" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2 text-xs text-white/40">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          {hackathons.filter((h) => h.status === "open").length} open now
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((h) => (
          <div
            key={h.id}
            onClick={() => setSelectedId(h.id === selectedId ? null : h.id)}
            className={`bg-[#13131a] border rounded-xl p-5 cursor-pointer transition-all ${
              selectedId === h.id
                ? "border-blue-500/50 bg-blue-600/5"
                : "border-white/10 hover:border-white/20"
            }`}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="text-white font-semibold text-sm">{h.name}</h3>
                <p className="text-xs text-white/40 mt-0.5">{h.org}</p>
              </div>
              <span className={`text-[10px] px-2 py-1 rounded-full border font-medium flex-shrink-0 ${statusStyles[h.status]}`}>
                {statusLabels[h.status]}
              </span>
            </div>

            <p className="text-xs text-white/60 mb-4 leading-relaxed">{h.desc}</p>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-white/5 rounded-lg p-2.5 text-center">
                <div className="text-sm font-bold text-white">{h.prizes}</div>
                <div className="text-[10px] text-white/40 mt-0.5">Prize Pool</div>
              </div>
              <div className="bg-white/5 rounded-lg p-2.5 text-center">
                <div className="text-sm font-bold text-white">{h.participants}</div>
                <div className="text-[10px] text-white/40 mt-0.5">Hackers</div>
              </div>
              <div className="bg-white/5 rounded-lg p-2.5 text-center">
                <div className="text-xs font-bold text-white">{h.deadline}</div>
                <div className="text-[10px] text-white/40 mt-0.5">Deadline</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {h.tags.map((tag) => (
                <span key={tag} className="text-[10px] bg-white/5 border border-white/10 text-white/50 px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            {/* Expanded */}
            {selectedId === h.id && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-xs text-white/50 mb-2 font-medium">Prize Tracks:</p>
                <div className="space-y-1.5">
                  {h.tracks.map((track) => (
                    <div key={track} className="flex items-center gap-2 text-xs text-white/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                      {track}
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <button className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                    h.status === "open"
                      ? "bg-blue-600 hover:bg-blue-500 text-white"
                      : "bg-white/10 text-white/40 cursor-not-allowed"
                  }`}>
                    {h.status === "open" ? "Apply Now →" : h.status === "upcoming" ? "Coming Soon" : "Ended"}
                  </button>
                  <button className="flex-1 py-2 text-xs font-semibold rounded-lg bg-white/5 hover:bg-white/10 text-white/60 border border-white/10 transition-all">
                    Ask AI About Tracks
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* MCP Prompt hint */}
      <div className="bg-blue-600/5 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3">
        <span className="text-lg flex-shrink-0">🤖</span>
        <div>
          <p className="text-sm font-medium text-white">Use AI to Find Your Best Track</p>
          <p className="text-xs text-white/50 mt-1">
            With Devfolio MCP connected, try: <span className="text-blue-300 font-mono">"Suggest the best prize tracks for my project based on my codebase."</span>
          </p>
        </div>
      </div>
    </div>
  );
}
