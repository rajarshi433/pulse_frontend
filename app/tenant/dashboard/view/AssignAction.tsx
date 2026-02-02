"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

/* ======================================================
   TYPES
====================================================== */

type AssignableType = "pool" | "individual";

type User = {
  id: string;
  name: string;
};

type Props = {
  assignableType: AssignableType;
  users?: User[];
  onAssign: (userId?: string) => void;
};

/* ======================================================
   COMPONENT
====================================================== */

export default function AssignAction({
  assignableType,
  users = [],
  onAssign,
}: Props) {
  const [selected, setSelected] = useState("");

  /* ======================================================
     POOL MODE
  ====================================================== */

  if (assignableType === "pool") {
    return (
      <Button
        onClick={() => onAssign()}
        className="
          h-10
          gap-2
          px-5
          rounded-xl
          shadow-sm
        "
      >
        <UserPlus className="size-4" />
        Assign
      </Button>
    );
  }

  /* ======================================================
     INDIVIDUAL MODE (FIXED ALIGNMENT)
  ====================================================== */

  return (
    <div
      className="
        flex
        items-center
        h-10
        rounded-xl
        overflow-hidden
        border
        bg-background
        shadow-sm
      "
    >
      {/* SELECT */}
      <Select value={selected} onValueChange={setSelected}>
        <SelectTrigger
          className="
            h-full
            flex-1
            border-0
            shadow-none
            rounded-none
            focus:ring-0
          "
        >
          <SelectValue placeholder="Select user" />
        </SelectTrigger>

        <SelectContent>
          {users.map((u) => (
            <SelectItem key={u.id} value={u.id}>
              {u.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* DIVIDER */}
      <div className="w-px h-full bg-border" />

      {/* BUTTON */}
      <Button
        disabled={!selected}
        onClick={() => onAssign(selected)}
        className="
          h-full
          rounded-none
          px-5
          gap-2
          border-0
          shadow-none
        "
      >
        <UserPlus className="size-4" />
        Assign
      </Button>
    </div>
  );
}