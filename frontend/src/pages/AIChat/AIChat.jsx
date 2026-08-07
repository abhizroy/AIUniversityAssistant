import { useState, useEffect, useRef } from "react";

import ChatSidebar from "../../components/AIChat/ChatSidebar";
import ChatMessage from "../../components/AIChat/ChatMessage";
import ChatInput from "../../components/AIChat/ChatInput";
import TypingIndicator from "../../components/AIChat/TypingIndicator";
import SelectedDocument from "../../components/AIChat/SelectedDocument";

import { sendMessage, getChats, getChat } from "../../services/aiService";

import { getDocuments, askDocument } from "../../services/documentService";

import "./AIChat.css";

function AIChat() {
  const [messages, setMessages] = useState([]);
  const [chats, setChats] = useState([]);

  const [documents, setDocuments] = useState([]);

  // Documents currently attached to this message
  const [selectedDocuments, setSelectedDocuments] = useState([]);

  const [currentChat, setCurrentChat] = useState(null);

  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  const streamResponse = async (responseText) => {
    let currentText = "";

    // Create empty assistant message
    setMessages((prev) => [
      ...prev,

      {
        role: "assistant",

        content: "",
      },
    ]);

    for (let i = 0; i < responseText.length; i++) {
      currentText += responseText[i];

      setMessages((prev) => {
        const updated = [...prev];

        updated[updated.length - 1] = {
          ...updated[updated.length - 1],

          content: currentText,
        };

        return updated;
      });

      await new Promise((resolve) => setTimeout(resolve, 8));
    }
  };

  useEffect(() => {
    loadChats();
    loadDocuments();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const loadChats = async () => {
    try {
      const data = await getChats();

      setChats(data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadDocuments = async () => {
    try {
      const docs = await getDocuments();

      setDocuments(docs);
    } catch (error) {
      console.error(error);
    }
  };

  const loadChat = async (chatId) => {
    try {
      const chat = await getChat(chatId);

      setCurrentChat(chatId);

      setMessages(chat.messages || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUploadedDocuments = (newDocuments) => {
    setDocuments((prev) => [...newDocuments, ...prev]);

    setSelectedDocuments((prev) => [...prev, ...newDocuments]);
  };

  const removeDocument = (id) => {
    setSelectedDocuments((prev) => prev.filter((doc) => doc.id !== id));
  };

  const handleSend = async (text) => {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,

      {
        role: "user",

        content: text,
      },
    ]);

    setLoading(true);

    try {
      // ===============================
      // Document Chat
      // ===============================

      if (selectedDocuments.length > 0) {
        const result = await askDocument(
          selectedDocuments.map((doc) => doc.id),

          text,
        );

        setLoading(false);
        await streamResponse(result.answer);

        setSelectedDocuments([]);
      }

      // ===============================
      // Normal AI Chat
      // ===============================
      else {
        const data = await sendMessage(
          text,

          currentChat,
        );

        if (!currentChat) {
          setCurrentChat(data.chat_id);
        }

        setLoading(false);
        await streamResponse(data.response);

        await loadChats();
      }
    } catch (error) {
      console.error(error);

      setLoading(false);
      await streamResponse("Something went wrong.");
    }

  };

  return (
    <div className="ai-chat-page">
      <ChatSidebar
        chats={chats}
        currentChat={currentChat}
        onSelectChat={loadChat}
        onNewChat={() => {
          setMessages([]);

          setCurrentChat(null);

          setSelectedDocuments([]);
        }}
        refreshChats={loadChats}
      />

      <div className="chat-main">
        <div className="chat-header">
          <h2>AI University Assistant</h2>
        </div>

        <div className="chat-messages">
          {messages.map((message, index) => (
            <ChatMessage key={index} message={message} />
          ))}

          {loading && <TypingIndicator />}

          <div ref={messagesEndRef}></div>
        </div>

        <SelectedDocument
          documents={selectedDocuments}
          onRemove={removeDocument}
        />

        <ChatInput
          onSend={handleSend}
          disabled={loading}
          onDocumentUploaded={handleUploadedDocuments}
        />
      </div>
    </div>
  );
}

export default AIChat;
