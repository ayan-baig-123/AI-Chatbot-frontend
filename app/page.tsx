"use client";
 
import { Send, Sparkles, Zap, Flame } from "lucide-react";
import { useEffect, useState, useRef } from "react";

interface MessageProps { text: string; sender: "me" | "them"; }

export default function Home() {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<MessageProps[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Yeh ref hamesha latest chat state ko yaad rakhega echo check karne ke liye
  const chatRef = useRef<MessageProps[]>([]);
  useEffect(() => {
    chatRef.current = chat;
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [chat, isTyping]);

  useEffect(() => {
    const ws = new WebSocket("wss://ai-chatbot-backend-tjxq.onrender.com/ws/chat/");
    
    ws.onopen = () => console.log("Cyber Node Active!");
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const rawText = data.message || "";
      const cleanText = rawText.replace(/👤 Aap:|🤖 Bot:|🤖 AI:/g, "").trim();

      // Typing band karein jab reply aaye
      setIsTyping(false);

      // 🔥 FIX: Echo Filter - Agar wapas aane wala msg bilkul hamare aakhri msg jaisa hai, toh block karo
      const lastSentMessage = chatRef.current[chatRef.current.length - 1];
      if (lastSentMessage && lastSentMessage.text === cleanText && lastSentMessage.sender === "me") {
        return; // Dubara add mat karo!
      }

      // Agar kisi aur ka (ya Bot ka) naya response hai, toh list mein dalo
      setChat((prev) => [...prev, { text: cleanText, sender: "them" }]);
    };
    
    setSocket(ws);
    return () => ws.close();
  }, []);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (socket && message.trim()) {
      const currentMsg = message.trim();
      
      // 1. Screen par apna message dalo
      setChat((prev) => [...prev, { text: currentMsg, sender: "me" }]);
      
      // 2. Django ko bhejo
      socket.send(JSON.stringify({ "message": currentMsg }));
      
      setMessage("");
      setIsTyping(true); // Typing indicator chalao
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Cyber Lights */}
      <div className="absolute top-0 left-1/2 w-[2px] h-full bg-gradient-to-b from-cyan-500/20 via-pink-500/10 to-transparent animate-pulse" />
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-[100px] animate-bounce duration-[10s]" />
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-[100px] animate-bounce duration-[15s]" />

      <div className="w-full max-w-3xl h-[85vh] bg-[#111827]/80 border-2 border-cyan-500/30 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col overflow-hidden relative">
        {/* Neon Header */}
        <div className="px-6 py-4 bg-[#0d131f] border-b border-cyan-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-pink-500/20 rounded-lg text-pink-400 border border-pink-500/40">
              <Zap size={20} className="animate-bounce" />
            </div>
            <h1 className="text-xl font-black tracking-wider bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">CYBER_NEXUS</h1>
          </div>
          <span className="text-xs font-mono px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-md">NODE_ACTIVE</span>
        </div>

        {/* Chat Stream */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-transparent to-[#0d131f]/50">
          {chat.map((msg, index) => {
            const isMe = msg.sender === "me";
            return (
              <div key={index} className={`flex ${isMe ? "justify-end" : "justify-start"} animate-[slideIn_0.25s_ease-out]`}>
                <div className={`max-w-[75%] px-5 py-3 rounded-xl font-medium tracking-wide shadow-lg transition-all duration-300 ${
                  isMe 
                    ? "bg-gradient-to-r from-pink-600 to-rose-600 rounded-tr-none text-white shadow-[0_4px_15px_rgba(219,39,119,0.3)] hover:scale-[1.02]" 
                    : "bg-[#1f2937] border border-cyan-500/20 rounded-tl-none text-cyan-100 shadow-[0_4px_15px_rgba(0,0,0,0.4)] hover:border-cyan-400"
                }`}>
                  {msg.text}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-[#1f2937] border border-pink-500/30 px-4 py-3 rounded-xl rounded-tl-none text-pink-400 flex items-center gap-2 text-xs font-mono">
                <Flame size={14} className="animate-spin" /> CYBER_BOT IS COMPUTING...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Cyber Input */}
        <form onSubmit={sendMessage} className="p-4 bg-[#0d131f] border-t border-cyan-500/20 flex gap-3">
          <input
            type="text" value={message} onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter terminal command..."
            className="flex-1 bg-[#090d16] border border-cyan-500/30 rounded-xl px-5 py-3 text-cyan-300 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500/30 font-mono"
          />
          <button type="submit" className="px-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-pink-500 hover:to-rose-600 rounded-xl font-bold transition-all duration-300 transform active:scale-95 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            SEND
          </button>
        </form>
      </div>
      <style jsx global>{` @keyframes slideIn { 0% { opacity: 0; transform: translateY(15px); } 100% { opacity: 1; transform: translateY(0); } } `}</style>
    </div>
  );
}
