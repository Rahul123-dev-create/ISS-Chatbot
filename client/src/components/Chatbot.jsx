import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Send, Bot } from "lucide-react";
import { Link } from "react-router-dom";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

const sendMessageToServer = async (message) => {
  const apiUrl = `${BACKEND_URL}/api/chatbot`;

  console.log("[Chatbot DEBUG] Sending message:", message);
  console.log("[Chatbot DEBUG] Backend URL:", apiUrl);

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    console.log("[Chatbot DEBUG] Response status:", res.status);

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      console.error("[Chatbot DEBUG] Server error:", errBody);
      throw new Error("Server responded with " + res.status);
    }

    const data = await res.json();

    console.log("[Chatbot DEBUG] Backend response:", data);

    return data;
  } catch (error) {
    console.error("[Chatbot DEBUG] Fetch error:", error);

    return {
      reply: "Sorry, I couldn't reach the server. Please try again later.",
    };
  }
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          sender: "bot",
          text: "Hello 👋 I’m ISAC your AI assistant. How can I help you today?",
        },
        {
          sender: "bot",
          text: "I can give you a quick tour, answer common questions, or redirect you to our forms.",
        },
      ]);
    }
  }, [isOpen, messages.length]);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  const handleSend = async (messageToSend, isQuickAction = false) => {
    const userMessage = messageToSend || userInput.trim();

    if (!userMessage) return;

    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);

    if (!isQuickAction) {
      setUserInput("");
    }

    setIsTyping(true);

    try {
      const data = await sendMessageToServer(userMessage);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: data.reply,
          cta: data.cta || null,
        },
      ]);
    } catch (error) {
      console.error("[Chatbot DEBUG] handleSend error:", error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Sorry, I couldn't reach the server.",
        },
      ]);
    }

    setIsTyping(false);
  };

  const handleQuickAction = (action) => {
    const label = quickActions.find((qa) => qa.action === action)?.label;

    if (label) {
      handleSend(label, true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { label: "Website Guide", action: "tour" },
    { label: "Customer Care", action: "customer-care" },
    { label: "FAQs", action: "faqs" },
  ];

  return (
    <>
      <motion.button
        className="fixed bottom-8 right-8 p-4 rounded-full shadow-lg z-50 transition-all"
        style={{
          background: "#060640",
          boxShadow: "0 0 15px rgba(64, 224, 208, 0.5)",
        }}
        onClick={handleOpen}
        initial={{ scale: 1, x: 0 }}
        whileHover={{
          scale: 1.1,
          boxShadow: "0 0 25px rgba(64, 224, 208, 0.7)",
        }}
        animate={isOpen ? { scale: 0, x: 100 } : { scale: 1, x: 0 }}
      >
        <Bot size={32} color="#40E0D0" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-8 right-8 max-w-xs h-[70vh] max-h-[600px] flex flex-col rounded-2xl shadow-2xl z-50 backdrop-blur-md"
            style={{
              background: "rgba(6, 0, 9, 0.9)",
              boxShadow: "0 0 30px rgba(64, 224, 208, 0.5)",
            }}
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center p-4 border-b border-gray-700">
              <h2 className="text-xl font-bold text-[#40E0D0]">ISAC</h2>

              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-[#40E0D0]"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-[#F5F5F5]">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.sender === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`p-3 rounded-lg max-w-[80%] ${
                      msg.sender === "user"
                        ? "bg-white text-black"
                        : "bg-gray-800/50 text-[#40E0D0]"
                    }`}
                  >
                    {msg.text}

                    {msg.cta && msg.sender === "bot" && (
                      <div className="mt-2">
                        <Link
                          to={msg.cta.link}
                          className="inline-block px-3 py-1 text-sm font-semibold bg-[#40E0D0] text-black rounded"
                        >
                          {msg.cta.text}
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-lg bg-gray-800/50 text-gray-400">
                    typing...
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            <div className="p-4 flex flex-wrap gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => handleQuickAction(action.action)}
                  className="px-4 py-2 rounded-md font-semibold text-white"
                  style={{
                    background: "#060640",
                    boxShadow: "0 0 8px rgba(64, 224, 208, 0.4)",
                  }}
                >
                  {action.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-4 border-t border-gray-700 flex items-center"
            >
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your question..."
                className="flex-1 bg-[#060009] border border-[#068330] rounded-lg px-4 py-2 mr-2 text-white"
              />

              <button
                type="submit"
                className="bg-[#060640] p-3 rounded-lg text-white"
                disabled={isTyping || !userInput.trim()}
              >
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;