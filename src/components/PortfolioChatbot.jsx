import { useEffect, useRef, useState } from "react";
import {
  FiSend,
  FiMessageCircle,
  FiX,
  FiRotateCcw,
  FiCpu,
} from "react-icons/fi";
import { retrievePortfolioContext } from "../utils/portfolioRag";

const quickPrompts = [
  "What is Civic Bloom Tracker?",
  "How does Fake News Detector work?",
  "How many LeetCode problems?",
  "Which CS subjects has he studied?",
  "What internship is he seeking?",
];

const greeting = {
  sender: "bot",
  text: "Hey! I'm Prajyot's AI assistant. Ask me about his projects, technical skills, education, or background.",
};

const PortfolioChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([greeting]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendMessage = (text) => {
    const message = text.trim();
    if (!message) return;

    const contextDocuments = retrievePortfolioContext(message);
    setMessages((current) => [...current, { sender: "user", text: message }]);
    setInput("");

    if (!contextDocuments.length) {
      setMessages((current) => [
        ...current,
        {
          sender: "bot",
          text: "I couldn't find that detail in the portfolio yet. Try asking about Prajyot's projects, skills, education, achievements, or contact options.",
          sources: [],
        },
      ]);
      return;
    }

    setMessages((current) => [
      ...current,
      {
        sender: "bot",
        text: contextDocuments
          .slice(0, 2)
          .map((document) => {
            const content = document.content.trim();
            if (document.id === "skills-overview") return content;
            return `${content.slice(0, 260)}${content.length > 260 ? "…" : ""}`;
          })
          .join("\n\n"),
        sources: contextDocuments.slice(0, 2),
      },
    ]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleQuickPrompt = (prompt) => {
    sendMessage(prompt);
  };

  const resetChat = () => {
    setMessages([greeting]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6">
      {isOpen && (
        <div className="mb-3 flex h-[min(570px,calc(100vh-7rem))] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#11182a] px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 text-white shadow-lg shadow-indigo-500/20">
                <FiCpu size={20} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate font-semibold text-white">
                    Prajyot's AI Assistant
                  </p>
                  <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-300">
                    Live
                  </span>
                </div>
                <p className="text-xs text-white/50">
                  Answers grounded in portfolio
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                className="rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
                aria-label="Reset conversation"
                title="Reset"
              >
                <FiRotateCcw size={16} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
                aria-label="Close chatbot"
              >
                <FiX size={20} />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.sender}-${index}`}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-3.5 py-3 text-sm leading-relaxed ${
                    message.sender === "user"
                      ? "rounded-br-md bg-[#5850EC] text-white"
                      : "rounded-bl-md border border-white/[0.06] bg-[#151d30] text-white/90"
                  }`}
                >
                  {message.text}
                  {message.sources?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-2">
                      {message.sources.map((source) => (
                        <span
                          key={source.id}
                          className="rounded-full bg-sky-400/10 px-2 py-1 text-[10px] text-sky-200"
                          title={`Portfolio source: ${source.title}`}
                        >
                          {source.title}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 px-4 pb-3">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleQuickPrompt(prompt)}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-left text-[11px] text-white/70 transition hover:border-sky-300/40 hover:bg-sky-300/10 hover:text-sky-100"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <label htmlFor="chatbot-message" className="sr-only">
              Chat message
            </label>
            <input
              id="chatbot-message"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about Prajyot's portfolio..."
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#5850EC]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="rounded-full bg-[#5850EC] p-2.5 text-white transition hover:bg-[#6a62ef] disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <FiSend size={18} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="ml-auto flex items-center gap-3 rounded-full border border-white/10 bg-[#080d18]/95 p-1.5 pl-4 text-white shadow-[0_12px_42px_rgba(0,0,0,0.45)] backdrop-blur transition hover:border-sky-300/40 hover:shadow-sky-900/30 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#050816]"
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={isOpen}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
          Ask Prajyot's AI
        </span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 text-white shadow-inner">
          {isOpen ? <FiX size={22} /> : <FiMessageCircle size={22} />}
        </span>
      </button>
    </div>
  );
};

export default PortfolioChatbot;
