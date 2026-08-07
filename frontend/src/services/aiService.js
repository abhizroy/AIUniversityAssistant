import api from "./api";

// Send Message
export const sendMessage = async (message, chatId = null) => {

    const response = await api.post("/chat/", {
        message,
        chat_id: chatId,
    });

    return response.data;
};


// Get all chats
export const getChats = async () => {

    const response = await api.get("/chat/");

    return response.data;
};


// Get single chat
export const getChat = async (chatId) => {

    const response = await api.get(`/chat/${chatId}`);

    return response.data;
};


// Delete chat
export const deleteChat = async (chatId) => {

    const response = await api.delete(`/chat/${chatId}`);

    return response.data;
};


// Rename chat
export const renameChat = async (chatId, title) => {

    const response = await api.put(`/chat/${chatId}`, {
        title,
    });

    return response.data;
};

export const togglePinChat = async (chatId) => {

    const response = await api.patch(
        `/chat/${chatId}/pin`
    );

    return response.data;

};