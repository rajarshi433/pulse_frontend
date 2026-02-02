"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    MessageSquare,
    History,
    Folder,
    Paperclip,
    UserPlus,
    RefreshCcw,
    Bold,
    Italic,
    List,
    ListOrdered,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import AssetsTab from "./AssetTab";
import DiscussionTab from "./DiscussionTab";

/* ======================================================
   TYPES
====================================================== */

type TabKey = "discussion" | "audit" | "assets";

type Tab = {
    key: TabKey;
    label: string;
    icon: React.ComponentType<any>;
};

/* ======================================================
   TABS (same style as configuration)
====================================================== */

const TABS: Tab[] = [
    { key: "discussion", label: "DISCUSSION", icon: MessageSquare },
    { key: "audit", label: "AUDIT LOG", icon: History },
    { key: "assets", label: "ASSETS", icon: Folder },
];

/* ======================================================
   MOCK DATA
====================================================== */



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

/* ======================================================
   MAIN COMPONENT
====================================================== */

export default function IssueActivityTabs() {
    const [active, setActive] = useState<TabKey>("discussion");

    return (
        <div className="mt-10 w-full rounded-2xl border bg-background shadow-sm overflow-hidden">
            {/* ---------- TAB BAR ---------- */}
            <div className="border-b">
                <div className="flex gap-6 px-6 py-3 relative">
                    {TABS.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = active === tab.key;

                        return (
                            <button
                                key={tab.key}
                                onClick={() => setActive(tab.key)}
                                className={`relative flex items-center gap-2 text-sm font-medium px-2 py-2 transition-colors ${
                                    isActive
                                        ? "text-primary"
                                        : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                <Icon className="size-4" />
                                {tab.label}

                                {isActive && (
                                    <motion.div
                                        layoutId="underline"
                                        className="absolute left-0 right-0 -bottom-[13px] h-[3px] rounded-full bg-primary"
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ---------- CONTENT ---------- */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="p-6"
                >
                    {active === "discussion" && <DiscussionTab />}
                    {active === "audit" && <AuditTab />}
                    {active === "assets" && <AssetsTab />}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

/* ======================================================
   AUDIT TAB (ICON ON CONNECTOR FIXED)
====================================================== */

function AuditTab() {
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
                            <div className="text-xs text-muted-foreground">
                                {item.id} • {item.user} | {item.date}
                            </div>
                            <div className="font-medium">{item.title}</div>
                            {/* <div className="text-xs text-muted-foreground mt-1">
                            </div> */}
                        </Card>
                    </div>
                );
            })}
        </div>
    );
}

