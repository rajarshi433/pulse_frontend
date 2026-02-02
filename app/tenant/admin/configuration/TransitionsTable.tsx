"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  IconEdit,
  IconTrash,
  IconCheck,
  IconX,
  IconPlus,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

/* ====================================================== */

export type TransitionRow = {
  id: string;
  buttonName: string;
  color: string;
  from: string;
  to: string;
  event: string;
  authRole: string;
  nextRole: string;
  type: "individual" | "pool";
  createdAt: string;
  updatedAt: string;
};

type Props = {
  data: TransitionRow[];
  events: string[];
  roles: string[];
};

const LIMIT = 40;

/* ====================================================== */

export default function TransitionsTable({ data, events, roles }: Props) {
  const [rows, setRows] = useState<TransitionRow[]>(data);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<TransitionRow | null>(null);

  /* ✅ NEW — confirm delete */
  const [deleteId, setDeleteId] = useState<string | null>(null);

  /* ====================================================== */
  /* CRUD */
  /* ====================================================== */

  const startEdit = (row: TransitionRow) => {
    setEditingId(row.id);
    setDraft({ ...row });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraft(null);
  };

  const saveEdit = () => {
    if (!draft) return;

    setRows((prev) =>
      prev.map((r) =>
        r.id === draft.id
          ? {
              ...draft,
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : r,
      ),
    );

    cancelEdit();
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    setRows((p) => p.filter((r) => r.id !== deleteId));
    setDeleteId(null);
  };

  const addNew = () => {
    const now = new Date().toISOString().slice(0, 10);

    const row: TransitionRow = {
      id: crypto.randomUUID(),
      buttonName: "",
      color: "#2563eb",
      from: "",
      to: "",
      event: "",
      authRole: "",
      nextRole: "",
      type: "individual",
      createdAt: now,
      updatedAt: now,
    };

    setRows((p) => [row, ...p]);
    startEdit(row);
  };

  /* ====================================================== */
  /* UI */
  /* ====================================================== */

  return (
    <>
      <div className="w-full rounded-2xl border bg-background shadow-sm overflow-hidden">

        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-muted/20 shrink-0">
          <div>
            <h2 className="text-lg font-semibold">Transitions</h2>
            <p className="text-sm text-muted-foreground">
              Manage workflow transitions
            </p>
          </div>

          <Button size="sm" onClick={addNew}>
            <IconPlus className="size-4 mr-1" />
            Add New Transition
          </Button>
        </div>

        {/* TABLE */}
        <div className="w-full overflow-x-auto">
          <div className="min-w-[1600px]">

            {/* HEADER ROW */}
            <div className="grid grid-cols-12 text-xs font-semibold uppercase tracking-wide text-muted-foreground bg-muted/30 border-b px-4 py-3 text-center">
              <div>Button</div>
              <div>Color</div>
              <div>From</div>
              <div>To</div>
              <div>Event</div>
              <div>Auth Role</div>
              <div>Next Role</div>
              <div>Type</div>
              <div>Created</div>
              <div>Updated</div>
              <div className="col-span-2">Actions</div>
            </div>

            {/* ROWS */}
            {rows.map((row, i) => {
              const editing = editingId === row.id;
              const r = editing ? draft! : row;

              return (
                <motion.div
                  key={row.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="grid grid-cols-12 items-start px-4 py-3 border-b text-sm hover:bg-muted/40 text-center hyphens-auto"
                >
                  <Cell>
                    <LimitedInput
                      value={r.buttonName}
                      onChange={(v) =>
                        setDraft((d) => d && { ...d, buttonName: v })
                      }
                      limit={LIMIT}
                      editing={editing}
                    />
                  </Cell>

                  <Cell>
                    {editing ? (
                      <Input
                        type="color"
                        className="h-9"
                        value={r.color}
                        onChange={(e) =>
                          setDraft((d) => d && { ...d, color: e.target.value })
                        }
                      />
                    ) : (
                      <div
                        className="w-6 h-6 rounded border mx-auto"
                        style={{ background: r.color }}
                      />
                    )}
                  </Cell>

                  <Cell>
                    <LimitedInput
                      value={r.from}
                      onChange={(v) =>
                        setDraft((d) => d && { ...d, from: v })
                      }
                      limit={LIMIT}
                      editing={editing}
                    />
                  </Cell>

                  <Cell>
                    <LimitedInput
                      value={r.to}
                      onChange={(v) =>
                        setDraft((d) => d && { ...d, to: v })
                      }
                      limit={LIMIT}
                      editing={editing}
                    />
                  </Cell>

                  <Cell>
                    <SelectBox
                      editing={editing}
                      value={r.event}
                      options={events}
                      onChange={(v) =>
                        setDraft((d) => d && { ...d, event: v })
                      }
                    />
                  </Cell>

                  <Cell>
                    <SelectBox
                      editing={editing}
                      value={r.authRole}
                      options={roles}
                      onChange={(v) =>
                        setDraft((d) => d && { ...d, authRole: v })
                      }
                    />
                  </Cell>

                  <Cell>
                    <SelectBox
                      editing={editing}
                      value={r.nextRole}
                      options={roles}
                      onChange={(v) =>
                        setDraft((d) => d && { ...d, nextRole: v })
                      }
                    />
                  </Cell>

                  <Cell>
                    <SelectBox
                      editing={editing}
                      value={r.type}
                      options={["individual", "pool"]}
                      onChange={(v) =>
                        setDraft((d) => d && { ...d, type: v as any })
                      }
                    />
                  </Cell>

                  <Cell center>{row.createdAt}</Cell>
                  <Cell center>{row.updatedAt}</Cell>

                  {/* ACTIONS */}
                  <div className="col-span-2 flex justify-center gap-1">
                    {editing ? (
                      <>
                        <Button size="icon" variant="ghost" onClick={cancelEdit}>
                          <IconX className="size-4 text-red-500" />
                        </Button>
                        <Button size="icon" variant="ghost" onClick={saveEdit}>
                          <IconCheck className="size-4 text-green-600" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button size="icon" variant="ghost" onClick={() => startEdit(row)}>
                          <IconEdit className="size-4" />
                        </Button>

                        {/* ✅ DELETE with confirm */}
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => setDeleteId(row.id)}
                        >
                          <IconTrash className="size-4 text-red-500" />
                        </Button>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================================================== */}
      {/* CONFIRM DELETE DIALOG */}
      {/* ================================================== */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Transition?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This transition will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground"
              onClick={confirmDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

/* ====================================================== */
/* Helpers */
/* ====================================================== */

function Cell({ children, center }: any) {
  return (
    <div className={`px-2 ${center ? "text-center text-muted-foreground" : ""}`}>
      {children}
    </div>
  );
}

function LimitedInput({ value, onChange, limit, editing }: any) {
  if (!editing) return <span>{value}</span>;

  return (
    <>
      <Input
        className="h-9"
        maxLength={limit}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="text-[10px] text-muted-foreground text-center">
        {value.length}/{limit}
      </p>
    </>
  );
}

function SelectBox({ value, options, onChange, editing }: any) {
  if (!editing) return <span>{value}</span>;

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-9 w-full">
        <SelectValue placeholder="Select..." />
      </SelectTrigger>
      <SelectContent>
        {options.map((o: string) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}