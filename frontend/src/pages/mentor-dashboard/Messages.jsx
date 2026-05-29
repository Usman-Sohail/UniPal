import { useState } from "react";
import { Send, User } from "lucide-react";

const CONTACTS = [
  { id: 1, name: "Alice Johnson", lastMessage: "See you tomorrow!" },
  { id: 2, name: "Bob Smith",     lastMessage: "Got it, thanks!" },
  { id: 3, name: "Charlie Brown", lastMessage: "Let's discuss later." },
];

const INITIAL_MESSAGES = [
  { id: 1, text: "Hello, how are you?",      sender: "me" },
  { id: 2, text: "I'm good! How about you?", sender: "them" },
  { id: 3, text: "Doing great, thanks!",     sender: "me" },
];

const Avatar = ({ name, size = "sm" }) => {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  const cls = size === "sm" ? "w-9 h-9 text-[12px]" : "w-10 h-10 text-[13px]";
  return (
    <div className={`${cls} rounded-full bg-accent-soft text-accent font-semibold flex items-center justify-center shrink-0`}>
      {initials}
    </div>
  );
};

const Messages = () => {
  const [selected, setSelected]     = useState(CONTACTS[0]);
  const [messages, setMessages]     = useState(INITIAL_MESSAGES);
  const [newMessage, setNewMessage] = useState("");

  const send = () => {
    if (!newMessage.trim()) return;
    setMessages((prev) => [...prev, { id: prev.length + 1, text: newMessage.trim(), sender: "me" }]);
    setNewMessage("");
  };

  return (
    <div>
      <h1 className="font-display font-semibold text-[26px] text-ink mb-6">Messages</h1>

      <div className="bg-surface border border-line rounded-xl overflow-hidden flex h-[520px]">
        {/* Contact list */}
        <div className="w-[220px] border-r border-line flex flex-col shrink-0">
          <div className="px-4 py-3 border-b border-line">
            <p className="text-[12px] font-medium text-ink-3 uppercase tracking-wide">Conversations</p>
          </div>
          <div className="flex-1 overflow-y-auto">
            {CONTACTS.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left border-b border-line-2 transition-colors ${
                  selected.id === c.id ? "bg-accent-soft" : "hover:bg-s2"
                }`}
              >
                <Avatar name={c.name} />
                <div className="min-w-0">
                  <p className={`text-[13px] font-semibold truncate ${selected.id === c.id ? "text-accent" : "text-ink"}`}>
                    {c.name}
                  </p>
                  <p className="text-[12px] text-ink-3 truncate">{c.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat panel */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-3.5 border-b border-line">
            <User size={16} className="text-ink-3" />
            <p className="font-semibold text-[14px] text-ink">{selected.name}</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-2.5 bg-bg">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`px-3.5 py-2.5 max-w-[70%] rounded-xl text-[13.5px] leading-snug ${
                  msg.sender === "me"
                    ? "bg-accent text-white self-end rounded-br-sm"
                    : "bg-surface border border-line text-ink self-start rounded-bl-sm"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex gap-2 px-4 py-3 border-t border-line bg-surface">
            <input
              type="text"
              placeholder="Type a message…"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              className="flex-1 bg-bg border border-line rounded-lg px-3.5 py-2 text-[13.5px] text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft"
            />
            <button
              onClick={send}
              className="bg-accent text-white px-3 py-2 rounded-lg hover:bg-accent-ink transition-colors"
              aria-label="Send"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
