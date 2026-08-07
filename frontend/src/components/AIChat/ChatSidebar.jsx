import { useState, useMemo } from "react";

import {
  deleteChat,
  renameChat,
  togglePinChat,
} from "../../services/aiService";

import "./ChatSidebar.css";

function ChatSidebar({
  chats,
  currentChat,
  onSelectChat,
  onNewChat,
  refreshChats,
}) {
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");

  const [search, setSearch] = useState("");

  const filteredChats = useMemo(() => {
    if (!search.trim()) return chats;

    return chats.filter((chat) =>
      chat.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, chats]);

  const handleRename = async (chat) => {
    if (editingId === chat.id) {
      if (title.trim()) {
        await renameChat(chat.id, title);

        setEditingId(null);

        refreshChats();
      }

      return;
    }

    setEditingId(chat.id);

    setTitle(chat.title);
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this chat?");

    if (!ok) return;

    await deleteChat(id);

    refreshChats();
  };

    const handlePin = async (chatId) => {
        try {
            await togglePinChat(chatId);

            if (refreshChats) {
                await refreshChats();
            }
        } catch (err) {
            console.error(err);
        }
    };

  return (
    <div className="chat-sidebar">
      <button className="new-chat-btn" onClick={onNewChat}>
        + New Chat
      </button>

      <div className="search-container">
        <input
          className="chat-search"
          type="text"
          placeholder="🔍 Search chats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button className="clear-search" onClick={() => setSearch("")}>
            ✕
          </button>
        )}
      </div>

      <div className="chat-list">
        {filteredChats.length === 0 ? (
          <p className="no-chat">{search ? "No matching chats" : "No Chats"}</p>
        ) : (
          filteredChats.map((chat) => (
            <div
              key={chat.id}
              className={`chat-item ${currentChat === chat.id ? "active-chat" : ""}`}
            >
              {editingId === chat.id ? (
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              ) : (
                <span onClick={() => onSelectChat(chat.id)}>{chat.title}</span>
              )}

              <div className="chat-actions">
                <button
                  title={chat.is_pinned ? "Unpin" : "Pin"}
                  onClick={() => handlePin(chat.id)}
                >
                  {chat.is_pinned ? "📌" : "📍"}
                </button>

                <button onClick={() => handleRename(chat)}>✏</button>

                <button onClick={() => handleDelete(chat.id)}>🗑</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ChatSidebar;
