"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Bell,
    Users,
    ListChecks,
    FolderKanban,
    ArrowRightLeft,
    Search,
    Plus,
} from "lucide-react";
import StatusTable from "./StatusTable";
import {
    MOCK_EVENTS,
    MOCK_ROLES,
    MOCK_STATUS,
    MOCK_TRANSITIONS,
    MOCK_WORKSPACES,
    PARAMETER_MOCK_DATA,
    VALUE_MOCK_DATA,
} from "./mock";
import EventsTable from "./EventsTable";
import RolesTable from "./RoleTable";
import WorkspaceTable from "./WorkspaceTable";
import TransitionsTable from "./TransitionsTable";
import ParametersTab from "./ParametersTab";
import { ParameterRow } from "./ParametersTab";
import ValuesTable from "./ValuesTab";

export const PARAMETER_OPTIONS = [
    "Title",
    "Description",
    "Priority",
    "Status",
    "Due Date",
];

type TabKey =
    | "events"
    | "roles"
    | "status"
    | "workspaces"
    | "transitions"
    | "parameters"
    | "values";

type Tab = {
    key: TabKey;
    label: string;
    icon: any;
};

const TABS: Tab[] = [
    { key: "events", label: "EVENTS", icon: Bell },
    { key: "roles", label: "ROLES", icon: Users },
    { key: "status", label: "STATUS", icon: ListChecks },
    { key: "workspaces", label: "WORKSPACES", icon: FolderKanban },
    { key: "transitions", label: "TRANSITIONS", icon: ArrowRightLeft },
    { key: "parameters", label: "PARAMETERS", icon: Search },
    { key: "values", label: "VALUES", icon: Plus },
];


/* ====================================================== */

export default function ConfigurationTabs() {
  const [active, setActive] = useState<TabKey>("events");

  return (
    <div className="w-full space-y-6">
      {/* ================= HEADER ================= */}
      <div className="ml-4">
        <h1 className="text-2xl font-semibold tracking-tight">
          Project Architecture
        </h1>
        <p className="text-sm text-muted-foreground">
          Define schema, workflows, and system rules
        </p>
      </div>

      {/* ================= FIXED WIDTH CONTAINER ================= */}
      <div className="w-full rounded-2xl border bg-background shadow-sm overflow-hidden">
        {/* -------- TAB BAR (fixed width, NOT scrollable) -------- */}
        <div className="border-b bg-background">
          <div className="flex items-center gap-6 px-6 py-3 relative">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = active === tab.key;

              return (
                <button
                  key={tab.key}
                  onClick={() => setActive(tab.key)}
                  className={`
                    relative flex items-center gap-2 text-sm font-medium
                    px-2 py-2 transition-colors
                    ${
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }
                  `}
                >
                  <Icon className="size-4" />
                  {tab.label}

                  {isActive && (
                    <motion.div
                      layoutId="tab-underline"
                      className="absolute left-0 right-0 -bottom-[13px] h-[3px] rounded-full bg-primary"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* -------- CONTENT (fixed width wrapper) -------- */}
        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="hyphens-auto"
            >
              <TabContent active={active} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ====================================================== */
/* 🔥 PLACEHOLDER CONTENT — you will replace later */
/* ====================================================== */

function TabContent({ active }: { active: TabKey }) {
    switch (active) {
        case "events":
            return <EventsTable data={MOCK_EVENTS} />;

        case "roles":
            return <RolesTable data={MOCK_ROLES} />;

        case "status":
            return <StatusTable data={MOCK_STATUS} />;

        case "workspaces":
            return <WorkspaceTable data={MOCK_WORKSPACES} />;

        case "transitions":
            return (
                <TransitionsTable
                    data={MOCK_TRANSITIONS}
                    events={["ev1", "ev2", "ev3"]}
                    roles={["rol1", "rol2", "rol3"]}
                />
            );

        case "parameters":
            return <ParametersTab data={PARAMETER_MOCK_DATA} />;

        case "values":
            return (
                <ValuesTable
                    data={VALUE_MOCK_DATA}
                    parameters={PARAMETER_OPTIONS}
                />
            );

        default:
            return null;
    }
}

function Placeholder({ title }: { title: string }) {
    return (
        <div className="flex items-center justify-center h-60 rounded-xl border border-dashed text-muted-foreground">
            {title} content goes here
        </div>
    );
}
