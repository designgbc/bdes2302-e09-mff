"use client";

import { useState } from "react";

export default function Home() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [history, setHistory] = useState("");
    const [status, setStatus] = useState("Loading chat...");
    const [loading, setLoading] = useState(false);

    function addMessage(label, text) {
        setMessages((prev) => [...prev, { label, text }]);
    }

    function showReply(data) {
        // Handle API response
    }

    async function sendMessage() {
        if (!input.trim() || loading) return;

        const message = input.trim();

        addMessage("You", message);
        setInput("");
        setLoading(true);
        setStatus("Thinking...");

        try {
            // API request goes here

            // Example:
            // const response = await fetch("/api/ai/request", {
            //   method: "POST",
            //   headers: { "Content-Type": "application/json" },
            //   body: JSON.stringify({ message, history }),
            // });
            //
            // const data = await response.json();
            // showReply(data);

        } catch (error) {
            addMessage("System", "Something went wrong. Please try again.");
            setStatus("Error");
        } finally {
            setLoading(false);
            setStatus("Ready");
        }
    }

    return (
        <main className="mx-auto w-full lg:w-2xlp-4 font-sans">
            <h1 className="mb-4 text-xl font-bold">
                Gemini Chatbot
            </h1>

            {/* Chat messages */}
            <div className="mb-4 h-64 overflow-y-auto border border-gray-300 p-2">
                {messages.map((message, index) => (
                    <div key={index} className="mb-2">
                        <strong>{message.label}:</strong>{" "}
                        {message.text}
                    </div>
                ))}
            </div>

            {/* Chat form */}
            <div>
                <label
                    htmlFor="message-input"
                    className="mb-1 block"
                >
                    Message
                </label>

                <textarea
                    id="message-input"
                    name="message"
                    rows={3}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="mb-2 block w-full border border-gray-300 p-2"
                />

                <button
                    type="button"
                    onClick={sendMessage}
                    disabled={!input.trim() || loading}
                    className="border border-gray-300 px-3 py-1 disabled:opacity-50"
                >
                    {loading ? "Sending..." : "Send"}
                </button>

                <p className="mt-2 text-sm text-gray-500">
                    {status}
                </p>
            </div>
        </main>
    );
}