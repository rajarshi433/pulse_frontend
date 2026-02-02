"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
    MessageSquare,
    Paperclip,
    UserCheck,
    RefreshCw,
    LucideIcon,
    UserPlus,
    RefreshCcw,
} from "lucide-react";
import { Card } from "@/components/ui/card";

/* ====================================================== */
/* TYPES */
/* ====================================================== */

type AuditType = "COMMENT" | "ATTACHMENT" | "ASSIGNMENT" | "STATUS";

type AuditItem = {
    id: string;
    code: string;
    user: string;
    type: AuditType;
    message: string;
    time: string;
};

const AUDIT_LOGS = [
  {
    id: "TRK-EVT-101",
    type: "comment",
    title: "Scheduled emergency patch deployment",
    user: "Alex Rivera",
    date: "29 Jan, 23:52",
  },
  {
    id: "TRK-EVT-102",
    type: "attachment",
    title: "Uploaded logs artifact",
    user: "Sam Chen",
    date: "29 Jan, 00:22",
  },
  {
    id: "TRK-EVT-103",
    type: "assignment",
    title: "Assigned Alex Rivera as Lead Responder",
    user: "Jordan Smith",
    date: "28 Jan, 12:22",
  },
  {
    id: "TRK-EVT-104",
    type: "status",
    title: "Status shifted to In Progress",
    user: "Jordan Smith",
    date: "28 Jan, 00:22",
  },
];

/* ====================================================== */
/* META */
/* ====================================================== */

const META: Record<AuditType, { icon: LucideIcon; bg: string; text: string }> =
    {
        COMMENT: {
            icon: MessageSquare,
            bg: "bg-blue-500/10",
            text: "text-blue-600",
        },
        ATTACHMENT: {
            icon: Paperclip,
            bg: "bg-amber-500/10",
            text: "text-amber-600",
        },
        ASSIGNMENT: {
            icon: UserCheck,
            bg: "bg-violet-500/10",
            text: "text-violet-600",
        },
        STATUS: {
            icon: RefreshCw,
            bg: "bg-green-500/10",
            text: "text-green-600",
        },
    };

/* ====================================================== */
/* MOCK FETCH (replace with API later) */
/* ====================================================== */

function fetchAudit(page: number): Promise<AuditItem[]> {
    return new Promise((res) => {
        setTimeout(() => {
            const data = Array.from({ length: 8 }).map((_, i) => ({
                id: `${page}-${i}`,
                code: `TRK-EVT-${page}${i}`,
                user: ["Alex", "Sam", "Jordan"][i % 3],
                type: ["COMMENT", "ATTACHMENT", "ASSIGNMENT", "STATUS"][
                    i % 4
                ] as AuditType,
                message: `Activity log message ${i + 1}`,
                time: "29 Jan, 23:52",
            }));

            res(data);
        }, 500);
    });
}

/* ====================================================== */
/* COMPONENT */
/* ====================================================== */

export default function AuditTab() {
  const getMeta = (type: string) => {
    switch (type) {
      case "comment":
        return {
          icon: MessageSquare,
          bg: "bg-blue-50",
          text: "text-blue-600",
        };
      case "attachment":
        return {
          icon: Paperclip,
          bg: "bg-orange-50",
          text: "text-orange-600",
        };
      case "assignment":
        return {
          icon: UserPlus,
          bg: "bg-violet-50",
          text: "text-violet-600",
        };
      default:
        return {
          icon: RefreshCcw,
          bg: "bg-green-50",
          text: "text-green-600",
        };
    }
  };

  return (
    <div className="relative pl-10">
      {AUDIT_LOGS.map((item, i) => {
        const meta = getMeta(item.type);
        const Icon = meta.icon;

        return (
          <div key={item.id} className="relative flex gap-6 mb-10">
            {/* ===== CONNECTOR + ICON ===== */}
            <div className="relative w-10 flex justify-center">
              {/* top */}
              {i !== 0 && (
                <span className="absolute top-0 h-1/2 w-px left-1/2 -translate-x-1/2 border-l border-dashed border-border" />
              )}

              {/* bottom */}
              {i !== AUDIT_LOGS.length - 1 && (
                <span className="absolute bottom-0 h-1/2 w-px left-1/2 -translate-x-1/2 border-l border-dashed border-border" />
              )}

              {/* icon */}
              <div
                className={`relative z-10 size-10 rounded-full flex items-center justify-center border shadow bg-background ${meta.bg}`}
              >
                <Icon className={`size-4 ${meta.text}`} />
              </div>
            </div>

            {/* ===== CARD ===== */}
            <Card className="flex-1 rounded-2xl p-4 shadow-sm">
              <div className="text-xs text-muted-foreground mb-1">
                {item.id} • {item.user}
              </div>
              <div className="font-medium">{item.title}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {item.date}
              </div>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
