"use client";

import { useState, useRef, useEffect } from "react";
import {
  FaRobot,
  FaTimes,
  FaMinus,
  FaUser,
} from "react-icons/fa";

import aiKnowledge from "./aiKnowledge";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
 const [isMinimized, setIsMinimized] = useState(false);
const [input, setInput] = useState("");
const [showQuickActions, setShowQuickActions] = useState(true);

const [messages, setMessages] = useState(() => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("jmedusphere-chat");

    if (saved) {
      return JSON.parse(saved);
    }
  }

  return [
   {
  sender: "ai",
  text: "👋 Hello! Welcome to JMEdusphere. I'm your AI assistant. Ask me anything about the platform.",
  time: new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  }),
},
  ];
});

const [isTyping, setIsTyping] = useState(false);

const messagesEndRef = useRef(null);
const inputRef = useRef(null);

useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [messages]);

useEffect(() => {
  localStorage.setItem(
    "jmedusphere-chat",
    JSON.stringify(messages)
  );
}, [messages]);

useEffect(() => {
  if (isOpen && !isMinimized) {
    inputRef.current?.focus();
  }
}, [isOpen, isMinimized]);

const typeResponse = (text) => {
  let index = 0;

  const aiMessage = {
    sender: "ai",
    text: "",
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  setMessages((prev) => [...prev, aiMessage]);

  const interval = setInterval(() => {
    index++;

    setMessages((prev) => {
      const updated = [...prev];

      updated[updated.length - 1] = {
        ...updated[updated.length - 1],
        text: text.slice(0, index),
      };

      return updated;
    });

    if (index >= text.length) {
      clearInterval(interval);
      setIsTyping(false);
    }
  }, 20);
};

const sendQuickMessage = (text) => {
  if (isTyping) return;

  const userMessage = {
    sender: "user",
    text,
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  setMessages((prev) => [...prev, userMessage]);

  setShowQuickActions(false);
  setInput("");
  setIsTyping(true);

  const userText = text.toLowerCase().replace(/[^\w\s]/g, "").trim();

  setTimeout(() => {
    let response =
      "Sorry, I couldn't understand that. Please try asking another question.";

    let highestScore = 0;

    for (const item of aiKnowledge) {
      let score = 0;

      for (const keyword of item.keywords) {
        if (userText.includes(keyword.toLowerCase())) {
          score++;
        }
      }

      if (score > highestScore) {
        highestScore = score;
        response = item.answer;
      }
    }

    typeResponse(response);
  }, 1000);
};

const sendMessage = () => {
  if (!input.trim() || isTyping) return;

  const userMessage = {
  sender: "user",
  text: input,
  time: new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  }),
};

  setMessages((prev) => [...prev, userMessage]);

  const userText = input
  .toLowerCase()
  .replace(/[^\w\s]/g, "")
  .trim();
  
  setInput("");
  setShowQuickActions(false);

  setIsTyping(true);

  setTimeout(() => {
    let response =
  "Sorry, I couldn't understand that. Please try asking another question.";

let highestScore = 0;

for (const item of aiKnowledge) {
  let score = 0;

  for (const keyword of item.keywords) {
    if (userText.includes(keyword.toLowerCase())) {
      score++;
    }
  }

  if (score > highestScore) {
    highestScore = score;
    response = item.answer;
  }
}

    typeResponse(response);
  }, 1000);
};


  return (
    <>
      {/* Floating AI Button */}
      {(!isOpen || isMinimized) && (
        <button
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
        }}
          className="fixed bottom-24 cursor-pointer right-8 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-purple-700 to-indigo-700 text-white shadow-[0_15px_35px_rgba(126,34,206,0.45)] hover:scale-110 transition-all duration-300 flex items-center justify-center animate-bounce"
        >
          <FaRobot size={28} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && !isMinimized && (
        <div className="fixed bottom-8 right-8 z-50 w-[370px] max-w-[95vw] bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">

          {/* Header */}
          <div className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white px-5 py-4 flex items-center justify-between">

            <div className="flex items-center gap-3">
              <div className="w-11 cursor-pointer h-11 rounded-full bg-white/20 flex items-center justify-center">
                <FaRobot size={22} />
              </div>

              <div>
                <h3 className="font-bold">
                  JMEdusphere AI
                </h3>

                <p className="text-xs text-purple-100">
                  🟢 Online
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">

            <button
                 onClick={() => {
                  setMessages([
                    {
                      sender: "ai",
                      text: "👋 Hello! Welcome to JMEdusphere. I'm your AI assistant. Ask me anything about the platform.",
                      time: new Date().toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      }),
                    },
                  ]);

                  setShowQuickActions(true);
                }}
                  className="text-xs px-2 py-1 rounded bg-white/20 hover:bg-white/30 transition"
                >
                  New
                </button>
                
                <button
                onClick={() => setIsMinimized(true)}
                className="hover:text-gray-200 cursor-pointer"
                >
                <FaMinus />
            </button>

              <button onClick={() => setIsOpen(false)} className="cursor-pointer">
                <FaTimes />
              </button> 

            </div>

          </div>

          {/* Chat Body */}
<div className="p-5 h-[420px] overflow-y-auto">

  {messages.map((message, index) => (
  <div
    key={index}
    className={`mb-4 flex ${
      message.sender === "user"
        ? "justify-end"
        : "justify-start"
    }`}
  >
    <div
      className={`flex items-end gap-2 ${
        message.sender === "user"
          ? "flex-row-reverse"
          : "flex-row"
      }`}
    >
      {/* Avatar */}
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center ${
          message.sender === "user"
            ? "bg-purple-700 text-white"
            : "bg-gray-200 text-purple-700"
        }`}
      >
        {message.sender === "user" ? (
          <FaUser size={18} />
        ) : (
          <FaRobot size={18} />
        )}
      </div>

      
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          message.sender === "user"
            ? "bg-purple-700 text-white"
            : "bg-gray-100 text-gray-700"
        }`}
      >
        <p>{message.text}</p>

        <p className="mt-2 text-[11px] opacity-70 text-right">
          {message.time}
        </p>
      </div>
    </div>
  </div>
))}
    
      

{isTyping && (
  <div className="mb-4 flex justify-start">
    <div className="bg-gray-100 px-4 py-3 rounded-2xl shadow-sm flex items-center gap-3">
      <FaRobot className="text-purple-700" />

      <div className="flex gap-1">
        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
        <span
          className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
          style={{ animationDelay: "0.2s" }}
        ></span>
        <span
          className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
          style={{ animationDelay: "0.4s" }}
        ></span>
      </div>
    </div>
  </div>
)}

  <div ref={messagesEndRef} />

  {/* Quick Actions */}

  {showQuickActions && (
  <div className="mt-6 flex flex-wrap gap-3">

    <button
      onClick={() => sendQuickMessage("Admissions")}
      className="bg-purple-100 cursor-pointer text-purple-700 px-4 py-2 rounded-full hover:bg-purple-200"
    >
      🎓 Admissions
    </button>

    <button
    onClick={() => sendQuickMessage("Courses")}
      className="bg-purple-100 cursor-pointer text-purple-700 px-4 py-2 rounded-full hover:bg-purple-200"
    >
      📚 Courses
    </button>

    <button
    onClick={() => sendQuickMessage("Payments")}
      className="bg-purple-100 cursor-pointer text-purple-700 px-4 py-2 rounded-full hover:bg-purple-200"
    >
      💳 Payments
    </button>

    <button
    onClick={() => sendQuickMessage("AI")}
      className="bg-purple-100 cursor-pointer text-purple-700 px-4 py-2 rounded-full hover:bg-purple-200"
    >
      🤖 AI Learning
    </button>

  </div>
    )}

</div>
  

          {/* Input */}
          <div className="border-t p-4">

            <div className="flex gap-3">

              <input
              ref={inputRef}
              disabled={isTyping}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="Ask me anything..."
              className="flex-1 border-2 border-gray-300 bg-white text-gray-800 placeholder:text-gray-500 rounded-xl px-4 py-3 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition-all duration-300"
            />

              <button
                onClick={sendMessage}
                disabled={isTyping}
                className={`px-5 rounded-xl transition ${
                  isTyping
                    ? "bg-gray-400 cursor-not-allowed text-white"
                    : "bg-purple-700 cursor-pointer text-white hover:bg-purple-800"
                }`}
              >
                {isTyping ? "Typing..." : "Send"}
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
}