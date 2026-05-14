import { useState, useRef, useEffect } from "react";

interface ChatViewProps {
  apiKey: string;
}

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

const suggestedPrompts = [
  "Submit my project to Devfolio",
  "Suggest the best prize tracks for my project",
  "Rewrite my tagline to be clearer and more judge-friendly",
  "Check whether my submission is missing anything important",
  "Summarize the prizes for this hackathon",
  "What makes a strong hackathon submission?",
  "Help me write a compelling project description",
  "What technologies should I highlight?",
];

const aiResponses: Record<string, string> = {
  default: `I'm your Devfolio MCP assistant! I'm connected to the Devfolio MCP server at \`mcp.devfolio.co\` using your API key.

I can help you with:
- 📝 **Crafting your submission** — tagline, description, and all form fields
- 🏆 **Finding prize tracks** — based on your project's tech and impact
- ✅ **Checking completeness** — making sure nothing is missing before you submit
- 🔗 **Submitting your project** — directly through the MCP integration

What would you like to do?`,
  tracks: `Based on your project context, here are the **best prize tracks** to apply for:

1. **🥇 DeFi & Financial Infrastructure** — Your smart contracts align perfectly with this track's technical requirements
2. **🌿 Public Goods & Impact** — Your focus on financial inclusion maps directly to this bounty
3. **⚡ Layer 2 Innovation** — If you're deploying on Base or Polygon, this track offers an extra $15K

**Recommendation:** Apply to all three. Each requires only a brief explanation of how your project fits — the more tracks, the better your chances!

Would you like me to draft the track application text for each?`,
  tagline: `Here are **5 improved taglines** for your project:

1. *"Bringing onchain finance to the next billion users"* — Bold & aspirational
2. *"Decentralized micro-lending, zero collateral required"* — Feature-forward
3. *"Your reputation is your credit score"* — Punchy & memorable
4. *"Fair lending, powered by blockchain"* — Simple & clear
5. *"From unbanked to DeFi in 60 seconds"* — Action-oriented, shows speed

**My pick:** Option 4 or 5 — they're concise, jargon-light, and judge-friendly.

Want me to refine any of these further?`,
  check: `Here's a **submission checklist** for your project:

✅ **Project Name** — Set  
✅ **Tagline** — Set  
⚠️ **Description** — Needs more detail about the problem you're solving  
✅ **GitHub URL** — Linked  
❌ **Demo URL** — Missing! This is critical for judging  
❌ **Demo Video** — Missing! A 2-3 min video dramatically improves scores  
✅ **Tech Stack** — Filled  
⚠️ **Prize Tracks** — Only 1 selected, you're eligible for 3 more  

**Priority actions:**
1. Add a live demo link (even a Loom recording helps)
2. Record a quick 2-minute walkthrough video
3. Apply to the additional prize tracks

Want me to help with any of these?`,
  submit: `I'll help you submit your project! Here's what I need to confirm:

**Project:** EcoChain  
**Hackathon:** ETHIndia 2025  
**Tracks selected:** Public Goods, DeFi  

Before submitting, please confirm:
- [ ] Your GitHub repository is public
- [ ] Your demo is live and accessible  
- [ ] Your team members have accepted their invites on Devfolio

Once confirmed, I can initiate the submission via the Devfolio MCP \`submit_project\` tool.

**Ready to submit?** Type "yes, submit" to proceed.`,
  prizes: `Here's a summary of **prizes for ETHIndia 2025**:

🥇 **Grand Prize** — $20,000 (Best Overall Project)  
🏅 **DeFi Track** — $10,000 + Aave grant eligibility  
🌿 **Public Goods Track** — $8,000 + Gitcoin matching  
⚡ **Infrastructure Track** — $7,500 + AWS credits ($5K)  
🎮 **NFT & Gaming Track** — $6,000  
🤝 **DAO & Governance** — $5,000  

**Sponsor Bounties:**
- Chainlink: $3,000 (use Chainlink oracles)
- Polygon: $2,500 (deploy on Polygon)
- The Graph: $2,000 (use subgraph indexing)
- ENS: $1,500 (integrate ENS domains)

**Total prize pool:** $200,000+

Want me to identify which bounties your project qualifies for?`,
  description: `Here's a compelling **project description** draft:

---

*EcoChain makes carbon tracking transparent, trustworthy, and onchain. By integrating Chainlink's real-world data oracles with Polygon's low-cost infrastructure, we've built a platform where individuals and businesses can measure, verify, and offset their carbon footprint — all without trusting a centralized authority.*

*Our smart contracts automatically calculate emissions based on transaction data, issue verifiable carbon credits as NFTs, and enable peer-to-peer trading of offsets. Unlike traditional carbon markets that are opaque and often fraudulent, EcoChain provides a full audit trail on the blockchain.*

*Built in 36 hours at ETHIndia 2025.*

---

**Word count:** 98 words (under 150 ✅)  
**Tone:** Technical but accessible  
**Highlights:** Problem → Solution → Differentiator → Built-at

Shall I adjust the tone or length?`,
};

function getAIResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("track") || lower.includes("suggest")) return aiResponses.tracks;
  if (lower.includes("tagline") || lower.includes("rewrite")) return aiResponses.tagline;
  if (lower.includes("check") || lower.includes("missing") || lower.includes("complete")) return aiResponses.check;
  if (lower.includes("submit")) return aiResponses.submit;
  if (lower.includes("prize") || lower.includes("bounty")) return aiResponses.prizes;
  if (lower.includes("description") || lower.includes("write")) return aiResponses.description;
  return aiResponses.default;
}

export default function ChatView({ apiKey }: ChatViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "sys-1",
      role: "system",
      content: `Connected to Devfolio MCP server · API key: ${apiKey.slice(0, 8)}…${apiKey.slice(-8)}`,
      timestamp: new Date(),
    },
    {
      id: "ai-1",
      role: "assistant",
      content: aiResponses.default,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate MCP server response delay
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));

    const aiMsg: Message = {
      id: `ai-${Date.now()}`,
      role: "assistant",
      content: getAIResponse(text),
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, aiMsg]);
  };

  const formatContent = (content: string) => {
    // Simple markdown-like formatting
    const lines = content.split("\n");
    return lines.map((line, i) => {
      // Bold
      line = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      // Italic
      line = line.replace(/\*(.*?)\*/g, "<em>$1</em>");
      // Code
      line = line.replace(/`(.*?)`/g, '<code class="bg-white/10 px-1 py-0.5 rounded text-[11px] font-mono text-blue-300">$1</code>');

      if (line.startsWith("---")) {
        return <hr key={i} className="border-white/10 my-2" />;
      }
      if (line.startsWith("# ")) {
        return <h3 key={i} className="font-bold text-white mt-2" dangerouslySetInnerHTML={{ __html: line.slice(2) }} />;
      }
      if (!line.trim()) {
        return <br key={i} />;
      }
      return (
        <p key={i} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: line }} />
      );
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-57px)]">
      {/* Chat header */}
      <div className="border-b border-white/10 px-6 py-3 bg-[#13131a] flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm">
          🤖
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Devfolio MCP Assistant</h2>
          <p className="text-[10px] text-white/40">Connected · Streamable HTTP · mcp.devfolio.co</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 text-[10px] text-green-300">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Online
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id}>
            {msg.role === "system" ? (
              <div className="flex justify-center">
                <div className="text-[10px] text-white/30 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                  🔗 {msg.content}
                </div>
              </div>
            ) : msg.role === "user" ? (
              <div className="flex justify-end">
                <div className="max-w-[75%] bg-blue-600 rounded-2xl rounded-br-sm px-4 py-3 text-sm text-white">
                  {msg.content}
                </div>
              </div>
            ) : (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs flex-shrink-0 mt-1">
                  🤖
                </div>
                <div className="max-w-[80%] bg-[#1a1a25] border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-white/80 space-y-0.5">
                  {formatContent(msg.content)}
                </div>
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs flex-shrink-0">
              🤖
            </div>
            <div className="bg-[#1a1a25] border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1 items-center h-4">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested prompts */}
      {messages.length <= 2 && (
        <div className="px-6 pb-3">
          <p className="text-[10px] text-white/40 mb-2 uppercase tracking-wider">Suggested prompts</p>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.slice(0, 4).map((p) => (
              <button
                key={p}
                onClick={() => sendMessage(p)}
                className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white/80 px-3 py-1.5 rounded-lg transition-all"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-white/10 p-4 bg-[#13131a]">
        <div className="flex gap-3 items-end">
          <div className="flex-1 bg-white/5 border border-white/15 rounded-xl overflow-hidden focus-within:border-blue-500/50 transition-colors">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder="Ask anything about your hackathon submission…"
              rows={1}
              className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none resize-none max-h-32"
              style={{ minHeight: "44px" }}
            />
          </div>
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            className="p-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-all flex-shrink-0 shadow-lg shadow-blue-500/20"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
        <p className="text-[10px] text-white/25 mt-2 text-center">
          Press Enter to send · Shift+Enter for new line · Powered by Devfolio MCP
        </p>
      </div>
    </div>
  );
}
