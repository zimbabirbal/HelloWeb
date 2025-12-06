import React, { useState } from "react";
import { useChat } from "../context/ChatContext";
import "../styles/chat.css";

const MessageInput = () => {
  const [text, setText] = useState("");
  const { sendGroupMessage, isConnected } = useChat();

  const handleSend = () => {
    if (!text.trim()) return;
    sendGroupMessage(text);
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Send on Shift+Enter, allow Enter for new line
    if (e.key === "Enter" && e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="input-container">
      <textarea
        className="message-input"
        disabled={!isConnected}
        placeholder={isConnected ? "Type message... (Shift+Enter to send)" : "Connect first"}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={4}
      />

      <button
        className="send-btn"
        disabled={!isConnected}
        onClick={handleSend}
      >
        Send
      </button>
    </div>
  );
};

export default MessageInput;
