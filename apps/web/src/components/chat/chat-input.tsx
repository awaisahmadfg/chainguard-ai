"use client";

import type { RefObject } from "react";
import { DashboardIcon } from "@/components/dashboard/dashboard-icons";
import type { SuggestedPrompt } from "@/lib/mock-chat";

type ChatInputProps = {
  inputRef: RefObject<HTMLTextAreaElement | null>;
  onChipSelect: (prompt: SuggestedPrompt) => void;
  onChange: (value: string) => void;
  onSend: () => void;
  value: string;
  suggestions: SuggestedPrompt[];
};

export function ChatInput({
  inputRef,
  onChipSelect,
  onChange,
  onSend,
  value,
  suggestions,
}: ChatInputProps) {
  return (
    <div className="border-t border-[#1f2924] bg-[#0c0c0e] px-4 py-5 sm:px-6">
      <div className="mb-3 flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            className="inline-flex items-center gap-1 rounded-md border border-[#27272a] bg-[#121214] px-3 py-1.5 text-[11px] font-medium text-[#9aaca1] transition-colors hover:border-emerald-500/35 hover:text-emerald-300"
            key={suggestion.label}
            onClick={() => onChipSelect(suggestion)}
            type="button"
          >
            {suggestion.label}
          </button>
        ))}
      </div>

      <div className="relative flex items-end gap-2 rounded-xl border border-[#27272a] bg-[#09090b] p-1.5 transition-all focus-within:border-emerald-500/60 focus-within:shadow-[0_0_12px_rgba(16,185,129,0.12)]">
        <textarea
          className="max-h-32 min-h-[44px] w-full resize-none border-none bg-transparent px-3 py-3 text-sm leading-5 text-[#f2f0f3] outline-none placeholder:text-[#6b7a71]"
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              onSend();
            }
          }}
          placeholder="Ask about findings, lines, or recommended fixes…"
          ref={inputRef}
          rows={1}
          value={value}
        />
        <button
          aria-label="Send message"
          className="mb-0.5 mr-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-black transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!value.trim()}
          onClick={onSend}
          type="button"
        >
          <DashboardIcon className="size-5" name="play" />
        </button>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3 px-1">
        <span className="text-[11px] text-[#6b7a71]">
          Enter to send · Shift+Enter for new line
        </span>
        <span className="flex items-center gap-1 text-[11px] text-[#6b7a71]">
          <DashboardIcon className="size-3 text-emerald-400" name="shield" />
          Context-aware
        </span>
      </div>
    </div>
  );
}
