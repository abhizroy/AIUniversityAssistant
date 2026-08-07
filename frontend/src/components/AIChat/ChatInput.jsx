import { useState, useRef } from "react";
import { FiPaperclip, FiSend } from "react-icons/fi";

import { uploadDocuments } from "../../services/documentService";

import "./ChatInput.css";

function ChatInput({

    onSend,

    onDocumentUploaded,

    disabled

}) {

    const [message, setMessage] = useState("");

    const fileRef = useRef(null);

    const handleSend = () => {

        if (!message.trim()) return;

        onSend(message);

        setMessage("");

    };

    const handleKeyDown = (e) => {

        if (

            e.key === "Enter" &&

            !e.shiftKey

        ) {

            e.preventDefault();

            handleSend();

        }

    };

    const handleFiles = async (e) => {

        const files = Array.from(e.target.files);

        if (files.length === 0) return;

        try {

            const uploadedDocuments = await uploadDocuments(files);

            if (onDocumentUploaded) {

                onDocumentUploaded(uploadedDocuments);

            }

            // Reset input so the same file(s) can be selected again
            e.target.value = "";

        }

        catch (error) {

            console.error(error);

            alert("Failed to upload document.");

        }

    };

    return (

        <div className="chat-input-wrapper">

            <div className="chat-input-box">

                <button

                    type="button"

                    className="attach-btn"

                    title="Upload Documents"

                    onClick={() => fileRef.current.click()}

                >

                    <FiPaperclip />

                </button>

                <textarea

                    placeholder="Message AI University Assistant..."

                    value={message}

                    rows={1}

                    disabled={disabled}

                    onChange={(e) =>

                        setMessage(e.target.value)

                    }

                    onKeyDown={handleKeyDown}

                />

                <button

                    type="button"

                    className="send-btn"

                    disabled={disabled}

                    onClick={handleSend}

                >

                    <FiSend />

                </button>

                <input

                    ref={fileRef}

                    type="file"

                    hidden

                    multiple

                    accept=".pdf,.doc,.docx,.txt"

                    onChange={handleFiles}

                />

            </div>

        </div>

    );

}

export default ChatInput;