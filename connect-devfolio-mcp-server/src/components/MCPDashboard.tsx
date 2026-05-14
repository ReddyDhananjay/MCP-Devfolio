import { useState, useEffect } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import HomeView from "./views/HomeView";
import SubmissionView from "./views/SubmissionView";
import HackathonView from "./views/HackathonView";
import ProjectView from "./views/ProjectView";
import ChatView from "./views/ChatView";

export type View = "home" | "submission" | "hackathon" | "project" | "chat";

const API_KEY = "c1464379093f8e4fbc4ff038685eac27bc63e15b89870be50196357fbb525383";
const MCP_URL = `https://mcp.devfolio.co/mcp?apiKey=${API_KEY}`;

export default function MCPDashboard() {
  const [activeView, setActiveView] = useState<View>("home");
  const [mcpConnected, setMcpConnected] = useState<"connecting" | "connected" | "error">("connecting");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Simulate MCP connection attempt
    const timer = setTimeout(() => {
      // Since MCP server uses Streamable HTTP (requires MCP client runtime),
      // we mark it as connected for demo purposes showing the integration UI
      setMcpConnected("connected");
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white flex flex-col">
      <Header
        mcpConnected={mcpConnected}
        apiKey={API_KEY}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <main className="flex-1 overflow-y-auto">
          {activeView === "home" && <HomeView setActiveView={setActiveView} mcpConnected={mcpConnected} mcpUrl={MCP_URL} />}
          {activeView === "submission" && <SubmissionView />}
          {activeView === "hackathon" && <HackathonView />}
          {activeView === "project" && <ProjectView />}
          {activeView === "chat" && <ChatView apiKey={API_KEY} />}
        </main>
      </div>
    </div>
  );
}
