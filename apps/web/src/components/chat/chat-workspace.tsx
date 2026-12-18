"use client";

import { useEffect, useRef, useState } from "react";
import {
  buildMockReply,
  initialMessages,
  suggestedPrompts,
  type ChatMessage,
  type SuggestedPrompt,
} from "@/lib/mock-chat";
import { ChatInput } from "./chat-input";
import { ChatMessages } from "./chat-messages";
import { CodeContextPanel } from "./code-context-panel";

export function ChatWorkspace() {
  const [draft, setDraft] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [mobilePanel, setMobilePanel] = useState<"chat" | "code">("chat");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isThinking]);

  async function sendMessage(messageText: string) {
    const trimmed = messageText.trim();

    if (!trimmed || isThinking) {
      return;
    }

    setMessages((current) => [
      ...current,
      {
        content: trimmed,
        id: `user-${Date.now()}`,
        role: "user",
      },
    ]);
    setDraft("");
    setIsThinking(true);
    await new Promise((resolve) => window.setTimeout(resolve, 700));
    setMessages((current) => [...current, buildMockReply(trimmed)]);
    setIsThinking(false);
    inputRef.current?.focus();
  }

  function handleChipSelect(prompt: SuggestedPrompt) {
    void sendMessage(prompt.prompt);
  }

  return (
    <div className="-mx-4 -my-6 flex h-[calc(100vh-3.5rem)] min-h-0 overflow-hidden sm:-mx-6 sm:h-[calc(100vh-4rem)] lg:-mx-8 lg:-my-8">
      <div className="flex min-h-0 w-full flex-1 flex-col md:flex-row">
        <div className="flex gap-2 border-b border-[#1f2924] px-4 py-2 md:hidden">
          <button
            className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors ${
              mobilePanel === "chat"
                ? "bg-emerald-500/15 text-emerald-300"
                : "text-[#9aaca1] hover:text-[#f2f0f3]"
            }`}
            onClick={() => setMobilePanel("chat")}
            type="button"
          >
            Chat
          </button>
          <button
            className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors ${
              mobilePanel === "code"
                ? "bg-emerald-500/15 text-emerald-300"
                : "text-[#9aaca1] hover:text-[#f2f0f3]"
            }`}
            onClick={() => setMobilePanel("code")}
            type="button"
          >
            Code context
          </button>
        </div>

        <section
          className={`min-h-0 min-w-0 flex-1 flex-col border-[#1f2924] bg-[#070708]/90 backdrop-blur-sm md:flex md:border-r ${
            mobilePanel === "chat" ? "flex" : "hidden md:flex"
          }`}
        >
          <header className="flex items-center justify-between gap-4 border-b border-[#1f2924] bg-[#0c0c0e]/80 px-5 py-4 sm:px-6">
            <div>
              <h1 className="text-xl font-semibold tracking-[-0.02em] text-[#f2f0f3] sm:text-2xl">
                Security agent
              </h1>
              <p className="mt-1 text-sm text-[#9aaca1]">
                Ask about findings, fixes, and contract context
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5">
              <span
                className={`size-2 rounded-full bg-emerald-400 ${
                  isThinking ? "animate-pulse" : "animate-pulse-soft"
                }`}
              />
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-400">
                {isThinking ? "Thinking" : "Online"}
              </span>
            </div>
          </header>

          <ChatMessages messages={messages} messagesEndRef={messagesEndRef} />
          {isThinking ? (
            <p className="border-t border-[#1f1f22] px-6 py-2.5 text-[12px] text-emerald-400">
              Retrieving security context and drafting a response…
            </p>
          ) : null}

          <ChatInput
            inputRef={inputRef}
            onChange={setDraft}
            onChipSelect={handleChipSelect}
            onSend={() => void sendMessage(draft)}
            suggestions={suggestedPrompts}
            value={draft}
          />
        </section>

        <div
          className={`min-h-0 min-w-0 flex-1 md:block md:max-w-md lg:max-w-lg ${
            mobilePanel === "code" ? "block" : "hidden md:block"
          }`}
        >
          <CodeContextPanel />
        </div>
      </div>
    </div>
  );
}
