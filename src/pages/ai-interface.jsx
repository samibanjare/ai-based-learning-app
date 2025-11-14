import React, { useState } from "react";
import "./pages-css/ai-interface.css";

const AIChatInterface = ({ shrink }) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: "user", text: "How can I improve my focus while working?" },
    { id: 2, sender: "ai", text: "Try setting short focus intervals with breaks. Use the Pomodoro technique!" },
  ]);

  const [input, setInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = { id: Date.now(), sender: "user", text: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setIsGenerating(true);

    // Simulated AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), sender: "ai", text: "That’s an interesting question! Let me explain..." },
      ]);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    
    <div className="chat-container"
      style={{
        // paddingLeft: shrink ? "60px" : "280px",

        paddingTop: "100px",
        paddingRight: "30px",

        height: "95vh",
        transition: "all 0.3s ease",
        marginLeft: "700px",
        borderRadius: "24px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxsShadow: "var(--shadow)",
      }}
    >
      <header className="chat-header">
        <div className="profile">
          <img
            src="https://img.icons8.com/fluency/96/bot.png"
            alt="AI Bot"
            className="bot-avatar"
          />
          <div>
            <h3>Chat with AI Bot</h3>
            <p>Online</p>
          </div>
        </div>
        <button className="premium-btn">✨ Try Premium</button>
      </header>

      <main className="chat-body">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-bubble ${msg.sender === "user" ? "user" : "ai"}`}
          >
            {msg.text}
          </div>
        ))}
        {isGenerating && (
          <div className="chat-bubble ai typing">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </main>

      <footer className="chat-input">
        <input
          type="text"
          placeholder="Ask me anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </footer>
    </div>
  );
};

export default AIChatInterface;
