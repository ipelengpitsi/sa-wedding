/*
 * ChatSection — Rainbow Nation Elegance (Revised)
 * Real-time guest chat using localStorage (GitHub Pages compatible)
 * SA voice: "Speak Your Heart" / "Leave Your Mark on Our Story"
 * Dark forest background, gold accents, sliding message animations
 *
 * For real-time chat across devices: create a free Firebase project and
 * replace the localStorage implementation with Firebase Realtime Database.
 */
import { useState, useEffect, useRef } from "react";

interface ChatMessage {
  id: string;
  name: string;
  message: string;
  timestamp: number;
  emoji: string;
}

const EMOJIS = ["💚", "💛", "❤️", "🎉", "🥂", "💍", "🌸", "✨", "🙏", "🦁"];

const DEMO_MESSAGES: ChatMessage[] = [
  {
    id: "demo1",
    name: "Mama Dlamini",
    message: "Congratulations to the beautiful couple! Wishing you a lifetime of love and happiness under the African sky! 🙏",
    timestamp: Date.now() - 3600000,
    emoji: "🙏",
  },
  {
    id: "demo2",
    name: "Uncle Sipho",
    message: "Thabo, you found yourself a queen! Naledi, welcome to the family! The lion has found his lioness! 🦁",
    timestamp: Date.now() - 1800000,
    emoji: "🦁",
  },
  {
    id: "demo3",
    name: "Zanele & Bongani",
    message: "We are so excited to celebrate with you both! See you on the 14th! Umuntu ngumuntu ngabantu 🎉",
    timestamp: Date.now() - 900000,
    emoji: "🎉",
  },
];

function useLocalChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const stored = JSON.parse(localStorage.getItem("wedding_chat") || "[]");
    const allMessages = [...DEMO_MESSAGES];
    const storedIds = new Set(DEMO_MESSAGES.map((m) => m.id));
    stored.forEach((m: ChatMessage) => {
      if (!storedIds.has(m.id)) allMessages.push(m);
    });
    return allMessages.sort((a, b) => a.timestamp - b.timestamp);
  });

  const addMessage = (msg: Omit<ChatMessage, "id">) => {
    const newMsg = { ...msg, id: `user_${Date.now()}` };
    setMessages((prev) => [...prev, newMsg]);
    const stored = JSON.parse(localStorage.getItem("wedding_chat") || "[]");
    stored.push(newMsg);
    localStorage.setItem("wedding_chat", JSON.stringify(stored));
  };

  return { messages, addMessage };
}

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatDate(ts: number) {
  const d = new Date(ts);
  const today = new Date();
  if (d.toDateString() === today.toDateString()) return "Today";
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

export default function ChatSection() {
  const { messages, addMessage } = useLocalChat();
  const [name, setName] = useState(() => localStorage.getItem("chat_name") || "");
  const [nameSet, setNameSet] = useState(() => !!localStorage.getItem("chat_name"));
  const [input, setInput] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState("💚");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSetName = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem("chat_name", name.trim());
      setNameSet(true);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !nameSet) return;
    addMessage({ name: name.trim(), message: input.trim(), timestamp: Date.now(), emoji: selectedEmoji });
    setInput("");
  };

  return (
    <section id="chat" className="relative py-24 overflow-hidden" style={{ background: "#0a1f14" }}>
      {/* Diagonal gold accent — bottom right */}
      <div
        className="absolute bottom-0 right-0 w-64 h-64 opacity-5"
        style={{ background: "#FFB612", clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
      />
      {/* Red left accent */}
      <div className="absolute top-0 left-0 w-2 h-full" style={{ background: "#DE3831", opacity: 0.5 }} />

      <div className="container max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-3">
            <div className="flex gap-1 flex-shrink-0">
              {["#DE3831","#FFB612","#007A4D","#1A1A1A"].map((c) => (
                <div key={c} className="w-3 h-8" style={{ background: c }} />
              ))}
            </div>
            <p className="font-body text-xs tracking-[0.35em] uppercase" style={{ color: "#FFB612" }}>
              Share your wishes
            </p>
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-white" style={{ lineHeight: 1.05 }}>
            Speak Your Heart,<br />
            <em className="italic" style={{ color: "#FFB612" }}>Leave Your Mark</em>
          </h2>
          <div className="w-20 h-1 mt-5" style={{ background: "#DE3831" }} />
          <p className="font-body mt-4 text-base" style={{ color: "rgba(253,246,227,0.55)" }}>
            Your words will be cherished long after the last dance
          </p>
        </div>

        {/* Chat container */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ border: "2px solid rgba(255,182,18,0.3)", background: "rgba(0,0,0,0.3)" }}
        >
          {/* Chat header bar */}
          <div
            className="flex items-center gap-3 px-5 py-4"
            style={{ background: "#007A4D", borderBottom: "2px solid rgba(255,182,18,0.3)" }}
          >
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <p className="font-body text-sm text-white font-medium ml-2">
              💬 Wedding Chat — {messages.length} messages
            </p>
            <div className="ml-auto flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-body text-xs text-green-300">Live</span>
            </div>
          </div>

          {/* Messages area */}
          <div
            className="p-5 space-y-4 overflow-y-auto"
            style={{ minHeight: "350px", maxHeight: "450px" }}
          >
            {messages.map((msg, i) => (
              <div
                key={msg.id}
                className="animate-slide-in flex gap-3 items-start"
                style={{ animationDelay: `${Math.min(i, 5) * 0.05}s` }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: "rgba(255,182,18,0.15)", border: "2px solid rgba(255,182,18,0.35)" }}
                >
                  {msg.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-body text-sm font-semibold" style={{ color: "#FFB612" }}>
                      {msg.name}
                    </span>
                    <span className="font-body text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                      {formatDate(msg.timestamp)} · {formatTime(msg.timestamp)}
                    </span>
                  </div>
                  <div
                    className="font-body text-sm leading-relaxed px-4 py-3 rounded-2xl rounded-tl-sm"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      color: "rgba(253,246,227,0.88)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    {msg.message}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div
            className="p-5"
            style={{ borderTop: "1px solid rgba(255,182,18,0.2)", background: "rgba(0,0,0,0.2)" }}
          >
            {!nameSet ? (
              <form onSubmit={handleSetName} className="flex gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name to join the chat..."
                  className="flex-1 font-body px-4 py-3 rounded-xl border-2 outline-none transition-all duration-200 bg-white/10 text-white placeholder-white/40"
                  style={{ borderColor: "rgba(255,182,18,0.3)" }}
                  onFocus={(e) => (e.target.style.borderColor = "#FFB612")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,182,18,0.3)")}
                  maxLength={30}
                />
                <button
                  type="submit"
                  className="font-body font-semibold px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{ background: "#FFB612", color: "#1A1A1A" }}
                >
                  Join Chat
                </button>
              </form>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="font-body text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Chatting as</span>
                  <span className="font-body text-sm font-semibold" style={{ color: "#FFB612" }}>{name}</span>
                  <button
                    onClick={() => { setNameSet(false); localStorage.removeItem("chat_name"); }}
                    className="font-body text-xs underline ml-1"
                    style={{ color: "rgba(255,255,255,0.35)" }}
                  >
                    (change)
                  </button>
                </div>
                <form onSubmit={handleSend} className="flex gap-3">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                      className="w-12 h-12 rounded-xl text-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                      style={{ background: "rgba(255,182,18,0.12)", border: "2px solid rgba(255,182,18,0.3)" }}
                    >
                      {selectedEmoji}
                    </button>
                    {showEmojiPicker && (
                      <div
                        className="absolute bottom-14 left-0 p-3 rounded-xl grid grid-cols-5 gap-2 z-20"
                        style={{ background: "#0d2e1e", border: "2px solid rgba(255,182,18,0.4)", minWidth: "180px" }}
                      >
                        {EMOJIS.map((em) => (
                          <button
                            key={em}
                            type="button"
                            onClick={() => { setSelectedEmoji(em); setShowEmojiPicker(false); }}
                            className="text-2xl hover:scale-125 transition-transform duration-150"
                          >
                            {em}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Write your message..."
                    className="flex-1 font-body px-4 py-3 rounded-xl border-2 outline-none transition-all duration-200 bg-white/10 text-white placeholder-white/40"
                    style={{ borderColor: "rgba(255,182,18,0.3)" }}
                    onFocus={(e) => (e.target.style.borderColor = "#FFB612")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,182,18,0.3)")}
                    maxLength={280}
                  />
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="font-body font-semibold px-5 py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-40"
                    style={{ background: "#FFB612", color: "#1A1A1A" }}
                  >
                    Send
                  </button>
                </form>
                <p className="font-body text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
                  💡 Messages are saved in your browser. For live real-time chat across all guests, connect Firebase Realtime Database.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Firebase upgrade note */}
        <div
          className="mt-6 p-5 rounded-xl"
          style={{ background: "rgba(255,182,18,0.07)", border: "1px solid rgba(255,182,18,0.2)" }}
        >
          <p className="font-body text-sm font-semibold mb-2" style={{ color: "#FFB612" }}>
            🔥 Enable Live Real-Time Chat
          </p>
          <p className="font-body text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
            To enable live chat that syncs across all guests' devices in real time, create a free Firebase 
            project at{" "}
            <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer"
              className="underline" style={{ color: "#FFB612" }}>
              console.firebase.google.com
            </a>
            , enable Realtime Database, and replace the config in ChatSection.tsx. Free tier is more than 
            sufficient for a wedding celebration.
          </p>
        </div>
      </div>
    </section>
  );
}
