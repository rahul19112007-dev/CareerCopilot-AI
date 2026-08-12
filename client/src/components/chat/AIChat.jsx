import { useState, useRef, useEffect } from "react";
import { Bot, User, Send, Loader2 } from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";
import api from "../../services/api";

const USER_ID =
  localStorage.getItem("careercopilot_user") ||
  crypto.randomUUID();

localStorage.setItem("careercopilot_user", USER_ID);

/*
 * TypingMessage
 *
 * Reveals the AI response progressively.
 * It works with normal text, bullets, paragraphs and line breaks.
 */
function TypingMessage({ text, speed = 25, onComplete }) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  const timerRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    // Reset when a new message arrives
    setDisplayedText("");
    setIsTyping(true);
    indexRef.current = 0;

    if (!text) {
      setIsTyping(false);
      onComplete?.();
      return;
    }

    /*
     * Split the response into words while preserving whitespace.
     *
     * Example:
     * "Hello Rahul! How are you?"
     *
     * becomes:
     * ["Hello", " ", "Rahul!", " ", "How", " ", "are", ...]
     */
    const parts = text.split(/(\s+)/);

    const typeNext = () => {
      if (indexRef.current >= parts.length) {
        setIsTyping(false);
        onComplete?.();
        return;
      }

      const nextPart = parts[indexRef.current];

      setDisplayedText((prev) => prev + nextPart);

      indexRef.current += 1;

      /*
       * Slightly faster for whitespace so the animation
       * doesn't pause unnaturally between every word.
       */
      const delay = /^\s+$/.test(nextPart)
        ? Math.max(speed * 0.35, 8)
        : speed;

      timerRef.current = setTimeout(typeNext, delay);
    };

    typeNext();

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [text, speed, onComplete]);

  return (
    <div className="whitespace-pre-wrap leading-7">
      {displayedText}

      {isTyping && (
        <span className="inline-block ml-1 align-middle">
          <span className="inline-block w-1.5 h-4 rounded-full bg-indigo-500 animate-pulse" />
        </span>
      )}
    </div>
  );
}

export default function AIChat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text:
        "👋 Hi Rahul! I'm CareerCopilot AI.\n\n" +
        "I can help you with:\n\n" +
        "• Resume Review\n" +
        "• ATS Optimization\n" +
        "• Interview Preparation\n" +
        "• Job Matching\n" +
        "• Career Guidance\n" +
        "• Cover Letter Writing\n\n" +
        "How can I help you today?",
      isNew: false,
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const chatRef = useRef(null);

  /*
   * Automatically scroll to the newest content.
   */
  useEffect(() => {
    chatRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  async function sendMessage() {
    const question = input.trim();

    if (!question || loading) return;

    // Add user's message immediately
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: question,
        isNew: false,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const { data } = await api.post("/chat", {
        message: question,
        user_id: USER_ID,
      });

      const answer =
        data?.answer ||
        "Sorry, I couldn't generate a response.";

      /*
       * Add the complete response to state.
       *
       * TypingMessage handles the visual animation.
       */
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: answer,
          isNew: true,
        },
      ]);
    } catch (err) {
      console.error("Chat error:", err);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "❌ Unable to connect to CareerCopilot AI.\n\n" +
            "Please check if the backend server is running.",
          isNew: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <Card className="flex flex-col h-full">
      {/* =========================
          CHAT AREA
      ========================== */}

      <div
        className="
          flex-1
          overflow-y-auto
          rounded-2xl
          border
          border-slate-200
          dark:border-slate-700
          bg-slate-50
          dark:bg-slate-900
          p-6
          space-y-6
          scroll-smooth
        "
      >
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";

          return (
            <div
              key={`${index}-${msg.role}`}
              className={`flex ${
                isUser
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`flex gap-3 max-w-[85%] ${
                  isUser
                    ? "flex-row-reverse"
                    : ""
                }`}
              >
                {/* =========================
                    AVATAR
                ========================== */}

                <div
                  className={`
                    w-11
                    h-11
                    rounded-full
                    flex
                    items-center
                    justify-center
                    shrink-0
                    shadow-sm
                    ${
                      isUser
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200"
                    }
                  `}
                >
                  {isUser ? (
                    <User size={18} />
                  ) : (
                    <Bot size={18} />
                  )}
                </div>

                {/* =========================
                    MESSAGE BUBBLE
                ========================== */}

                <div
                  className={`
                    rounded-2xl
                    px-5
                    py-4
                    leading-7
                    shadow-sm
                    transition-all
                    duration-200
                    ${
                      isUser
                        ? `
                          bg-indigo-600
                          text-white
                          rounded-tr-md
                        `
                        : `
                          bg-white
                          dark:bg-slate-800
                          border
                          border-slate-200
                          dark:border-slate-700
                          text-slate-800
                          dark:text-slate-100
                          rounded-tl-md
                        `
                    }
                  `}
                >
                  {msg.role === "assistant" &&
                  msg.isNew ? (
                    <TypingMessage
                      text={msg.text}
                      speed={22}
                    />
                  ) : (
                    <div className="whitespace-pre-wrap">
                      {msg.text}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* =========================
            THINKING INDICATOR
        ========================== */}

        {loading && (
          <div className="flex gap-3">
            {/* Bot Avatar */}

            <div
              className="
                w-11
                h-11
                rounded-full
                bg-slate-200
                dark:bg-slate-700
                flex
                items-center
                justify-center
                shrink-0
              "
            >
              <Bot size={18} />
            </div>

            {/* Thinking Bubble */}

            <div
              className="
                rounded-2xl
                rounded-tl-md
                bg-white
                dark:bg-slate-800
                border
                border-slate-200
                dark:border-slate-700
                px-5
                py-4
                flex
                items-center
                gap-3
                text-slate-600
                dark:text-slate-300
              "
            >
              <Loader2
                size={18}
                className="animate-spin text-indigo-500"
              />

              <span>Thinking</span>

              {/* Animated dots */}

              <span className="flex gap-1">
                <span
                  className="
                    w-1.5
                    h-1.5
                    rounded-full
                    bg-slate-400
                    animate-bounce
                  "
                />

                <span
                  className="
                    w-1.5
                    h-1.5
                    rounded-full
                    bg-slate-400
                    animate-bounce
                  "
                  style={{
                    animationDelay: "150ms",
                  }}
                />

                <span
                  className="
                    w-1.5
                    h-1.5
                    rounded-full
                    bg-slate-400
                    animate-bounce
                  "
                  style={{
                    animationDelay: "300ms",
                  }}
                />
              </span>
            </div>
          </div>
        )}

        {/* Scroll anchor */}

        <div ref={chatRef} />
      </div>

      {/* =========================
          INPUT AREA
      ========================== */}

      <div className="mt-6 flex gap-4">
        <textarea
          rows={2}
          value={input}
          disabled={loading}
          placeholder="Ask CareerCopilot AI anything..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="
            flex-1
            resize-none
            rounded-2xl
            border
            border-slate-300
            dark:border-slate-700
            bg-white
            dark:bg-slate-900
            text-slate-900
            dark:text-white
            px-5
            py-4
            outline-none
            transition
            focus:ring-2
            focus:ring-indigo-500
            disabled:opacity-60
            disabled:cursor-not-allowed
          "
        />

        <Button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          className="
            px-8
            transition
            disabled:opacity-60
            disabled:cursor-not-allowed
          "
        >
          {loading ? (
            <Loader2
              size={18}
              className="animate-spin"
            />
          ) : (
            <>
              <Send size={18} />
              Send
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
