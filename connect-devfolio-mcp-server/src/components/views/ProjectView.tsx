import { useState } from "react";

interface Metric {
  label: string;
  value: string;
  icon: string;
  color: string;
}

const metrics: Metric[] = [
  { label: "Profile Views", value: "1,248", icon: "👁", color: "text-blue-300" },
  { label: "Hackathons Joined", value: "7", icon: "🏆", color: "text-amber-300" },
  { label: "Projects Submitted", value: "4", icon: "🚀", color: "text-green-300" },
  { label: "Team Members", value: "3", icon: "👥", color: "text-purple-300" },
];

interface Skill {
  name: string;
  level: number;
}

const defaultSkills: Skill[] = [
  { name: "React / TypeScript", level: 90 },
  { name: "Solidity / Web3", level: 75 },
  { name: "Node.js / Express", level: 85 },
  { name: "Python / ML", level: 65 },
  { name: "Rust", level: 40 },
];

const sampleProjects = [
  {
    name: "EcoChain",
    hackathon: "ETHIndia 2024",
    status: "winner",
    track: "Public Goods",
    desc: "Carbon footprint tracker using Chainlink oracles and Polygon.",
    tech: ["React", "Solidity", "Chainlink", "Polygon"],
  },
  {
    name: "DecentLend",
    hackathon: "Build with Base 2024",
    status: "submitted",
    track: "DeFi",
    desc: "Decentralized micro-lending platform for underserved communities.",
    tech: ["Next.js", "Solidity", "Base", "The Graph"],
  },
  {
    name: "SkillSwap",
    hackathon: "InOut 10.0",
    status: "submitted",
    track: "Social Impact",
    desc: "Peer-to-peer skill exchange marketplace with reputation NFTs.",
    tech: ["React", "IPFS", "Polygon", "Ceramic"],
  },
];

const statusBadge: Record<string, string> = {
  winner: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  submitted: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  draft: "bg-white/10 text-white/40 border-white/10",
};

export default function ProjectView() {
  const [profile, setProfile] = useState({
    name: "Arjun Sharma",
    username: "arjun_builds",
    bio: "Full-stack developer & Web3 builder. Building at the intersection of AI and blockchain.",
    location: "Bengaluru, India",
    github: "github.com/arjun_builds",
    twitter: "@arjun_builds",
  });
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">My Project Profile</h1>
          <p className="text-white/50 text-sm mt-1">Manage your Devfolio profile and project history</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 text-xs text-green-300 bg-green-500/10 border border-green-500/20 px-3 py-2 rounded-lg">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Profile saved!
          </div>
        )}
      </div>

      {/* Profile Card */}
      <div className="bg-[#13131a] border border-white/10 rounded-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/20 h-20 relative">
          <div className="absolute -bottom-6 left-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 border-2 border-[#13131a] flex items-center justify-center text-xl font-bold text-white shadow-lg">
              {profile.name.charAt(0)}
            </div>
          </div>
        </div>
        <div className="px-6 pt-8 pb-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              {editing ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-white/50 mb-1 block">Name</label>
                      <input
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className="w-full bg-black/30 border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/50 mb-1 block">Username</label>
                      <input
                        value={profile.username}
                        onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                        className="w-full bg-black/30 border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-white/50 mb-1 block">Bio</label>
                    <textarea
                      rows={2}
                      value={profile.bio}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      className="w-full bg-black/30 border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50 resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-white/50 mb-1 block">Location</label>
                      <input
                        value={profile.location}
                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                        className="w-full bg-black/30 border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/50 mb-1 block">GitHub</label>
                      <input
                        value={profile.github}
                        onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                        className="w-full bg-black/30 border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => setEditing(false)}
                      className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white/70 rounded-lg text-sm transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-lg font-bold text-white">{profile.name}</h2>
                  <p className="text-sm text-white/50">@{profile.username}</p>
                  <p className="text-sm text-white/70 mt-2 leading-relaxed">{profile.bio}</p>
                  <div className="flex flex-wrap gap-4 mt-3 text-xs text-white/40">
                    <span className="flex items-center gap-1">📍 {profile.location}</span>
                    <span className="flex items-center gap-1">🐙 {profile.github}</span>
                    <span className="flex items-center gap-1">🐦 {profile.twitter}</span>
                  </div>
                </>
              )}
            </div>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="flex-shrink-0 px-3 py-1.5 bg-white/10 hover:bg-white/15 border border-white/10 text-white/60 rounded-lg text-xs font-medium transition-colors"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {metrics.map((m) => (
          <div key={m.label} className="bg-[#13131a] border border-white/10 rounded-xl p-4 text-center">
            <div className="text-xl mb-1">{m.icon}</div>
            <div className={`text-xl font-bold ${m.color}`}>{m.value}</div>
            <div className="text-[10px] text-white/40 mt-0.5">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skills */}
        <div className="bg-[#13131a] border border-white/10 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold text-white">Skills</h2>
          </div>
          <div className="p-5 space-y-4">
            {defaultSkills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-white/70">{skill.name}</span>
                  <span className="text-xs text-white/40">{skill.level}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="bg-[#13131a] border border-white/10 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold text-white">Past Projects</h2>
          </div>
          <div className="p-4 space-y-3">
            {sampleProjects.map((project) => (
              <div key={project.name} className="bg-white/3 hover:bg-white/5 border border-white/5 rounded-xl p-4 transition-colors">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-sm font-semibold text-white">{project.name}</h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium flex-shrink-0 ${statusBadge[project.status]}`}>
                    {project.status === "winner" ? "🏆 Winner" : "Submitted"}
                  </span>
                </div>
                <p className="text-[10px] text-white/40 mb-1.5">{project.hackathon} · {project.track}</p>
                <p className="text-xs text-white/60 mb-2.5">{project.desc}</p>
                <div className="flex flex-wrap gap-1">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[10px] bg-white/5 border border-white/10 text-white/40 px-1.5 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
