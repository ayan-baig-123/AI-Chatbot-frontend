"use client";
 
import { Send, Terminal, Cpu, MessageSquare, Shield, Activity, Sparkles } from "lucide-react";
import { useEffect, useState, useRef } from "react";

interface MessageProps { text: string; sender: "me" | "them"; }

export default function Home() {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<MessageProps[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const chatRef = useRef<MessageProps[]>([]);
  useEffect(() => {
    chatRef.current = chat;
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [chat, isTyping]);

  useEffect(() => {
    const ws = new WebSocket("wss://ai-chatbot-backend-tjxq.onrender.com/ws/chat/");
    
    ws.onopen = () => console.log("Quantum Encryption Link Established!");
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const rawText = data.message || "";
      const cleanText = rawText.replace(/👤 Aap:|🤖 Bot:|🤖 AI:/g, "").trim();

      setIsTyping(false);

      const lastSentMessage = chatRef.current[chatRef.current.length - 1];
      if (lastSentMessage && lastSentMessage.text === cleanText && lastSentMessage.sender === "me") {
        return; 
      }

      setChat((prev) => [...prev, { text: cleanText, sender: "them" }]);
    };
    
    setSocket(ws);
    return () => ws.close();
  }, []);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (socket && message.trim()) {
      const currentMsg = message.trim();
      
      setChat((prev) => [...prev, { text: currentMsg, sender: "me" }]);
      socket.send(JSON.stringify({ "message": currentMsg }));
      
      setMessage("");
      setIsTyping(true); 
    }
  };

  return (
    // 🌌 FULL SCREEN VIEWPORT DEAD CENTER LOCK
    <div className="w-screen h-screen h-screen-fallback bg-[#020205] flex items-center justify-center p-4 md:p-8 relative overflow-hidden font-sans antialiased selection:bg-cyan-500/30">
      
      {/* 🚀 ANIMATED NEURAL MESH GRID BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e908_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e908_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] pointer-events-none z-0 animate-grid-travel" />
      
      {/* 🔮 INTERACTIVE QUANTUM AURORA FLUID CORES (Pure Web-GL Vibe) */}
      <div className="absolute top-[10%] left-[15%] w-[45vw] h-[45vw] bg-gradient-to-tr from-cyan-500/20 via-blue-600/10 to-transparent rounded-full blur-[120px] pointer-events-none animate-quantum-float-1" />
      <div className="absolute bottom-[10%] right-[15%] w-[45vw] h-[45vw] bg-gradient-to-bl from-fuchsia-500/15 via-purple-600/10 to-transparent rounded-full blur-[140px] pointer-events-none animate-quantum-float-2" />
      
      {/* 🧬 SCANNING LASER LINE EFFCT */}
      <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent shadow-[0_0_15px_#06b6d4] pointer-events-none z-10 animate-laser-scan" />

      {/* 🛸 THE QUANTUM FRAME CONTAINER (Locked in absolute Center via Flexparent) */}
      <div className="w-full max-w-4xl h-[82vh] bg-gradient-to-b from-[#0a0f1d]/90 to-[#05070f]/95 backdrop-blur-3xl border border-cyan-500/30 rounded-[28px] shadow-[0_0_100px_rgba(6,182,212,0.15)] flex flex-col overflow-hidden relative z-20 group transition-all duration-700 hover:shadow-[0_0_120px_rgba(217,70,239,0.15)] hover:border-fuchsia-500/30">
        
        {/* Hologram Corner Accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400/60 rounded-tl-[28px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400/60 rounded-tr-[28px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-fuchsia-500/60 rounded-bl-[28px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-fuchsia-500/60 rounded-br-[28px] pointer-events-none" />

        {/* FUTURE TECH HEADER */}
        <div className="px-8 py-5 bg-[#04060c]/90 border-b border-cyan-500/20 flex items-center justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent animate-pulse" />
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-950 border border-cyan-500/40 rounded-xl flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Cpu size={22} className="animate-spin-slow text-cyan-400 group-hover:text-fuchsia-400 transition-colors" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl font-black tracking-[0.15em] font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-slate-200 to-fuchsia-400">NEXUS_MATRIX</h1>
              </div>
              <p className="text-[9px] font-mono text-slate-400 uppercase tracking-[0.25em] flex items-center gap-1.5 mt-1">
                <Activity size={10} className="text-cyan-400 animate-pulse" /> SYNC_STATE // SECURE_LINK
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/5 border border-cyan-500/20 rounded-lg font-mono text-[10px] text-cyan-400">
              <Shield size={12} />
              <span>ENC_256_RSA</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-fuchsia-500/5 border border-fuchsia-500/20 rounded-lg font-mono text-[10px] text-fuchsia-400 animate-pulse">
              <Terminal size={12} />
              <span>CORE_LIVE</span>
            </div>
          </div>
        </div>

        {/* CHAT STREAM TERMINAL */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-futuristic bg-[#03050a]/40 relative">
          {chat.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 animate-hologram-appear">
              <div className="w-20 h-20 bg-gradient-to-b from-slate-950 to-black rounded-2xl flex items-center justify-center text-cyan-400 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.1)] relative mb-6 group">
                <div className="absolute inset-0 border border-fuchsia-500/30 rounded-2xl scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500" />
                <MessageSquare size={30} className="text-cyan-400 group-hover:text-fuchsia-400 transition-colors" />
              </div>
              <h3 className="text-slate-200 font-bold font-mono tracking-widest text-sm uppercase">Awaiting Cognitive Input</h3>
              <p className="text-slate-500 text-xs font-mono max-w-xs mt-2 leading-relaxed">Neural pathway open. Input execution packet below to stream generation logs.</p>
            </div>
          )}

          {chat.map((msg, index) => {
            const isMe = msg.sender === "me";
            return (
              <div key={index} className={`flex ${isMe ? "justify-end" : "justify-start"} items-end gap-3 animate-quantum-entrance`}>
                <div className={`max-w-[72%] px-6 py-4 rounded-[20px] text-[15px] leading-relaxed tracking-wide shadow-2xl relative transition-all duration-300 ${
                  isMe 
                    ? "bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 rounded-br-none text-white font-medium border-r border-t border-cyan-400/30 shadow-[0_10px_30px_rgba(6,182,212,0.15)]" 
                    : "bg-[#09101f]/80 backdrop-blur-md border border-slate-800 rounded-bl-none text-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.5)] hover:border-cyan-500/40"
                }`}>
                  {msg.text}
                </div>
              </div>
            );
          })}

          {/* HYPER INTERACTIVE QUANTUM TYPING INDICATOR */}
          {isTyping && (
            <div className="flex justify-start items-center gap-3 anonymity animate-quantum-entrance">
              <div className="bg-[#09101f]/60 border border-fuchsia-500/30 px-6 py-4 rounded-[20px] rounded-bl-none flex items-center gap-4 shadow-lg shadow-fuchsia-500/5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-fuchsia-400 font-bold tracking-widest animate-pulse">
                  <Sparkles size={12} className="text-cyan-400" /> MATRIX_COMPUTING...
                </div>
                <div className="flex gap-1.5 items-center justify-center">
                  <div className="w-1.5 h-3 bg-fuchsia-400 animate-matrix-blink" style={{ animationDelay: "0ms" }} />
                  <div className="w-1.5 h-3 bg-cyan-400 animate-matrix-blink" style={{ animationDelay: "200ms" }} />
                  <div className="w-1.5 h-3 bg-purple-400 animate-matrix-blink" style={{ animationDelay: "400ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* GLOWING FLOATING INPUT CONTROL PANEL */}
        <div className="p-6 bg-[#04060c]/90 border-t border-cyan-500/20 relative z-10">
          <form onSubmit={sendMessage} className="flex gap-3 bg-black/80 border border-slate-800 p-2 rounded-xl focus-within:border-cyan-500 focus-within:shadow-[0_0_20px_rgba(6,182,212,0.15)] focus-within:scale-[1.005] transition-all duration-500">
            <input
              type="text" 
              value={message} 
              onChange={(e) => setMessage(e.target.value)}
              placeholder="// Execute command or matrix query payload here..."
              className="flex-1 bg-transparent px-5 py-3 text-cyan-300 placeholder-slate-700 focus:outline-none text-xs sm:text-sm tracking-widest font-mono"
            />
            <button 
              type="submit" 
              className="px-7 bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 hover:from-fuchsia-500 hover:via-purple-600 hover:to-cyan-500 text-white rounded-lg text-xs font-mono font-black tracking-widest flex items-center gap-2 transition-all duration-500 shadow-md border border-white/10 active:scale-[0.96]"
            >
              <span>RUN_CMD</span>
              <Send size={12} />
            </button>
          </form>
        </div>
      </div>

      {/* REVOLUTIONARY FUTURE CSS SHADERS & ANIMATION LOGIC */}
      <style jsx global>{`
        /* Dead Center Height Fix for iOS and Modern Browsers */
        .h-screen-fallback {
          height: 100dvh;
        }

        /* 3D Grid Travel Shader Effect */
        @keyframes grid-travel {
          0% { background-position: 0 0; }
          100% { background-position: 3rem 3rem; }
        }

        /* High Tech Laser Beam Scan */
        @keyframes laser-scan {
          0% { top: -5%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 105%; opacity: 0; }
        }

        /* Quantum Fluid Floating Loops */
        @keyframes q-float-1 {
          0%, 100% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
          50% { transform: translate(30px, -40px) rotate(180deg) scale(1.08); }
        }
        @keyframes q-float-2 {
          0%, 100% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
          50% { transform: translate(-40px, 30px) rotate(-180deg) scale(1.05); }
        }

        /* Fluid Entrance for Cyber Messages */
        @keyframes quantum-entrance {
          0% { opacity: 0; transform: translateY(30px) scale(0.95); filter: blur(4px); }
          100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }

        /* Matrix Data Cursor Indicator */
        @keyframes matrix-blink {
          0%, 100% { transform: scaleY(0.1); opacity: 0.3; }
          50% { transform: scaleY(1); opacity: 1; }
        }

        @keyframes hologram-appear {
          0% { opacity: 0; filter: brightness(0.2) contrast(2); transform: scale(0.98); }
          100% { opacity: 1; filter: brightness(1) contrast(1); transform: scale(1); }
        }

        .animate-grid-travel { animation: grid-travel 4s linear infinite; }
        .animate-laser-scan { animation: laser-scan 8s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .animate-quantum-float-1 { animation: q-float-1 20s ease-in-out infinite; }
        .animate-quantum-float-2 { animation: q-float-2 24s ease-in-out infinite; }
        .animate-quantum-entrance { animation: quantum-entrance 0.5s cubic-bezier(0.075, 0.82, 0.165, 1) forwards; }
        .animate-matrix-blink { animation: matrix-blink 0.8s ease-in-out infinite; }
        .animate-hologram-appear { animation: hologram-appear 1s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
        .animate-spin-slow { animation: spin 15s linear infinite; }

        /* Hidden Cyber Futurism Scrollbar */
        .scrollbar-futuristic::-webkit-scrollbar { width: 4px; }
        .scrollbar-futuristic::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-futuristic::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #06b6d4, #d946ef);
          border-radius: 99px;
        }
      `}</style>
    </div>
  );
}
