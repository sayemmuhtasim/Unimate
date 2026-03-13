import { useState } from "react";
import { Send, Users } from "lucide-react";

type Message = {
  id: number;
  sender: string;
  content: string;
  time: string;
  isMe: boolean;
};

export default function Chat() {
  const [selectedGroup, setSelectedGroup] = useState("CS Section A");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "Sarah Johnson",
      content: "Hey everyone! Did you complete the DSA assignment?",
      time: "10:30 AM",
      isMe: false,
    },
    {
      id: 2,
      sender: "You",
      content: "Yes, I just submitted it. It was challenging!",
      time: "10:32 AM",
      isMe: true,
    },
    {
      id: 3,
      sender: "Mike Chen",
      content: "I'm still working on question 3. Anyone want to discuss?",
      time: "10:35 AM",
      isMe: false,
    },
    {
      id: 4,
      sender: "Emily Davis",
      content: "Sure! We can meet at the library after lunch.",
      time: "10:37 AM",
      isMe: false,
    },
    {
      id: 5,
      sender: "You",
      content: "Count me in! See you at 2 PM.",
      time: "10:38 AM",
      isMe: true,
    },
  ]);

  const groups = [
    { name: "CS Section A", members: 45, unread: 3 },
    { name: "Data Structures Study Group", members: 12, unread: 0 },
    { name: "Web Dev Project Team", members: 5, unread: 1 },
    { name: "Database Class", members: 38, unread: 0 },
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        sender: "You",
        content: message,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isMe: true,
      };
      setMessages([...messages, newMessage]);
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-full flex flex-col pb-16">
      <div className="bg-primary text-primary-foreground p-4 shadow-lg">
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6" />
          <div className="flex-1">
            <h3>{selectedGroup}</h3>
            <p className="text-sm opacity-90">
              {groups.find((g) => g.name === selectedGroup)?.members} members
            </p>
          </div>
        </div>
      </div>

      <div className="bg-secondary p-3 border-b border-border overflow-x-auto">
        <div className="flex gap-2">
          {groups.map((group) => (
            <button
              key={group.name}
              onClick={() => setSelectedGroup(group.name)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors relative ${
                selectedGroup === group.name
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-card-foreground hover:bg-muted"
              }`}
            >
              {group.name}
              {group.unread > 0 && (
                <span className="absolute -top-1 -right-1 bg-destructive text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {group.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] ${msg.isMe ? "items-end" : "items-start"} flex flex-col`}>
              {!msg.isMe && <p className="text-xs text-muted-foreground mb-1">{msg.sender}</p>}
              <div
                className={`rounded-2xl px-4 py-2 ${
                  msg.isMe
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-card border border-border text-card-foreground rounded-bl-sm"
                }`}
              >
                <p>{msg.content}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{msg.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border p-4 bg-card">
        <div className="flex gap-2 items-end">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            rows={1}
            style={{ minHeight: "48px", maxHeight: "120px" }}
          />
          <button
            onClick={handleSendMessage}
            className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center hover:opacity-90 transition-opacity flex-shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
