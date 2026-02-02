"use client";

import { useState, useRef } from "react";
import { Send } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

/* ======================================================
   DISCUSSION TAB
====================================================== */

const MOCK_MESSAGES = [
    {
        id: 1,
        user: "Jordan Smith",
        text: "Initial diagnostics complete. Latency is localized to Frankfurt region. iwfhweoifh gheiorhg eghierhgerihg ghierghe rghe gerhg hihgerhgerihgerhg igherhgiorehgerigh ghierhgierhgi hihrgioerhg iorhg rihgoierhg eorhg\n 1.eifwie\n 2.irewhgirg",
        time: "00:22:42",
        mine: false,
    },
    {
        id: 2,
        user: "Sam Chen",
        text: "I've attached the raw logs from the connection pool.",
        time: "00:22:42",
        mine: false,
    },
    {
        id: 3,
        user: "Alex Rivera",
        text: "Confirmed. Preparing a patch to scale the database proxy.",
        time: "23:52:42",
        mine: true,
    },
];


export default function DiscussionTab() {
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [text, setText] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);

  /* ================= SEND ================= */

  const sendMessage = () => {
    const value = text.trim();
    if (!value) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        user: "You",
        text: value.replace(/\n/g, "<br/>"),
        time: now,
        mine: true,
      },
    ]);

    setText("");

    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  /* ================= UI ================= */

  return (
    <div className="flex flex-col gap-6">
      {/* ================= CHAT ================= */}

      <div className="flex flex-col gap-4 max-h-[420px] overflow-y-auto pr-2">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.mine ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-lg rounded-2xl px-4 py-3 text-sm shadow ${
                m.mine
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-xs opacity-70">{m.user}</span>
                <span className="text-[10px] opacity-60">{m.time}</span>
              </div>

              <div
                className="whitespace-pre-wrap break-words"
                dangerouslySetInnerHTML={{ __html: m.text }}
              />
            </div>
          </div>
        ))}

        <div ref={bottomRef} />
      </div>

      {/* ================= COMPOSER ================= */}

      <Card className="rounded-2xl border p-3 flex gap-3 items-end">
        <Textarea
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-h-[90px] resize-none"
        />

        <Button
          size="icon"
          onClick={sendMessage}
          disabled={!text.trim()}
        >
          <Send className="size-4" />
        </Button>
      </Card>
    </div>
  );
}
