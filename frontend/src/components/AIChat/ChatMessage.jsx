import { useState } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
    Prism as SyntaxHighlighter
} from "react-syntax-highlighter";

import {
    oneDark
} from "react-syntax-highlighter/dist/esm/styles/prism";

import "./ChatMessage.css";

function ChatMessage({ message }) {

    const isUser = message.role === "user";

    const [copied, setCopied] = useState(false);

    const copyMessage = async () => {

        try {

            await navigator.clipboard.writeText(message.content);

            setCopied(true);

            setTimeout(() => {

                setCopied(false);

            }, 2000);

        }

        catch (error) {

            console.error("Copy failed:", error);

        }

    };

    return (

        <div
            className={
                isUser
                    ? "message-row user"
                    : "message-row assistant"
            }
        >

            <div
                className={
                    isUser
                        ? "message user-message"
                        : "message assistant-message"
                }
            >

                {

                    !isUser && (

                        <button

                            className="copy-button"

                            onClick={copyMessage}

                        >

                            {

                                copied

                                    ? "✅ Copied!"

                                    : "📋 Copy"

                            }

                        </button>

                    )

                }

                <ReactMarkdown

                    remarkPlugins={[remarkGfm]}

                    components={{

                        code({

                            inline,

                            className,

                            children,

                            ...props

                        }) {

                            const match = /language-(\w+)/.exec(className || "");

                            return !inline && match ? (

                                <SyntaxHighlighter

                                    style={oneDark}

                                    language={match[1]}

                                    PreTag="div"

                                    {...props}

                                >

                                    {String(children).replace(/\n$/, "")}

                                </SyntaxHighlighter>

                            ) : (

                                <code

                                    className={className}

                                    {...props}

                                >

                                    {children}

                                </code>

                            );

                        }

                    }}

                >

                    {message.content}

                </ReactMarkdown>

            </div>

        </div>

    );

}

export default ChatMessage;