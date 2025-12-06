import React, { useState } from "react";
import { useChat } from "../context/ChatContext";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import "../styles/chat.css";

const ChatWindow = () => {
  const { username, connect, isConnected, sendPrivateMessage, clearMessages } = useChat();

  const [privateTo, setPrivateTo] = useState("");
  const [privateMsg, setPrivateMsg] = useState("");

  return (
    <div className="chat-window">
      <h2>Chat App ({username})</h2>

      {/* CONNECT BUTTON */}
      {!isConnected && (
        <button className="send-btn" onClick={connect}>
          Connect
        </button>
      )}

      {/* Disable content until connected */}
      {isConnected && (
        <>
          <MessageList />
          <MessageInput />

          <button className="clear-btn" onClick={clearMessages}>
            Clear All Messages
          </button>
        </>
      )}

      {!isConnected && <p style={{ color: "orange" }}>Not connected</p>}
    </div>
  );
};

export default ChatWindow;
