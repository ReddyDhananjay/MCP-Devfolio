import type { ReactNode } from "react";
import type { View } from "./MCPDashboard";

interface SidebarProps {
  activeView: View;
  setActiveView: (v: View) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const navItems: { id: View; label: string; icon: ReactNode; desc: string }[] = [
  {
    id: "home",
    label: "Dashboard",
    desc: "Overview & quick actions",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    id: "chat",
    label: "AI Assistant",
    desc: "Chat with Devfolio MCP",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    id: "submission",
    label: "Submission Helper",
    desc: "Craft winning submissions",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: "hackathon",
    label: "Hackathons",
    desc: "Browse active hackathons",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    id: "project",
    label: "My Project",
    desc: "Manage project details",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
];

export default function Sidebar({ activeView, setActiveView, sidebarOpen, setSidebarOpen }: SidebarProps) {
  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-[#13131a] border-r border-white/10
        transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 lg:block
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        pt-16 lg:pt-0
      `}
    >
      <div className="flex flex-col h-full p-4">
        {/* Nav */}
        <nav className="flex-1 space-y-1 mt-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id);
                setSidebarOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200
                ${activeView === item.id
                  ? "bg-blue-600/20 text-blue-300 border border-blue-500/30"
                  : "text-white/60 hover:text-white hover:bg-white/5 border border-transparent"
                }
              `}
            >
              <span className={activeView === item.id ? "text-blue-400" : "text-white/40"}>
                {item.icon}
              </span>
              <div>
                <div className="text-sm font-medium">{item.label}</div>
                <div className="text-[10px] opacity-60">{item.desc}</div>
              </div>
              {item.id === "chat" && (
                <span className="ml-auto text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded-full font-medium">
                  Live
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/10 pt-4 mt-4">
          <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-white/10 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-xs font-semibold text-white">MCP Protocol</span>
            </div>
            <p className="text-[10px] text-white/50 leading-relaxed">
              Connected via Streamable HTTP transport. Your AI tool can now read, assist, and submit your hackathon project.
            </p>
          </div>
          <p className="text-[10px] text-white/30 text-center mt-3">
            Devfolio MCP v1.0 · © 2025 Devfolio
          </p>
        </div>
      </div>
    </aside>
  );
}
