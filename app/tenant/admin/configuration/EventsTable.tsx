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
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

/* ====================================================== */

export type EventRow = {
  id: string;
  eventCode: string;
  description: string;
  createdAt: string;
  updatedAt: string;
};

const CODE_LIMIT = 30;
const DESC_LIMIT = 120;

/* ====================================================== */

export default function EventsTable({ data }: { data: EventRow[] }) {
  const [rows, setRows] = useState<EventRow[]>(data);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<EventRow | null>(null);

  const [deleteId, setDeleteId] = useState<string | null>(null);

  /* ================= ADD ================= */

  const addRow = () => {
    const id = crypto.randomUUID();

    const newRow: EventRow = {
      id,
      eventCode: "",
      description: "",
      createdAt: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    setRows((p) => [newRow, ...p]);
    setEditingId(id);
    setDraft(newRow);
  };

  /* ================= EDIT ================= */

  const startEdit = (row: EventRow) => {
    setEditingId(row.id);
    setDraft({ ...row });
  };

  const cancelEdit = () => {
    if (draft && !draft.eventCode) {
      setRows((p) => p.filter((r) => r.id !== draft.id));
    }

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
          : r
      )
    );

    setEditingId(null);
    setDraft(null);
  };

  /* ================= DELETE ================= */

  const confirmDelete = () => {
    if (!deleteId) return;
    setRows((p) => p.filter((r) => r.id !== deleteId));
    setDeleteId(null);
  };

  /* ====================================================== */

  return (
    <div className="w-full bg-background shadow-sm">
      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/20">
        <div>
          <h2 className="font-semibold text-lg">Events</h2>
          <p className="text-xs text-muted-foreground">
            Configure workflow events
          </p>
        </div>

        <Button onClick={addRow} className="gap-2">
          <IconPlus className="size-4" />
          Add New Definition
        </Button>
      </div>

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto">
        <div className="min-w-[900px]">
          {/* HEADER ROW */}
          <div className="grid grid-cols-12 items-center text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b bg-muted/30 px-4 py-3">
            <div className="col-span-3 text-center">Event Code</div>
            <div className="col-span-4 text-center">Description</div>
            <div className="col-span-2 text-center">Created At</div>
            <div className="col-span-2 text-center">Updated At</div>
            <div className="col-span-1 text-center">Actions</div>
          </div>

          {/* ROWS */}
          {rows.map((r, i) => {
            const editing = editingId === r.id;

            return (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                className="grid grid-cols-12 items-center px-4 py-3 border-b text-sm hover:bg-muted/40 transition-colors hyphens-auto"
              >
                {/* EVENT CODE */}
                <div className="col-span-3 px-2 text-center">
                  {editing ? (
                    <>
                      <Input
                        maxLength={CODE_LIMIT}
                        value={draft?.eventCode || ""}
                        onChange={(e) =>
                          setDraft((d) =>
                            d ? { ...d, eventCode: e.target.value } : d
                          )
                        }
                      />
                      <p className="text-[10px] text-muted-foreground text-right">
                        {(draft?.eventCode.length || 0)}/{CODE_LIMIT}
                      </p>
                    </>
                  ) : (
                    <span className="font-medium">{r.eventCode}</span>
                  )}
                </div>

                {/* DESCRIPTION */}
                <div className="col-span-4 px-2 text-center">
                  {editing ? (
                    <>
                      <Input
                        maxLength={DESC_LIMIT}
                        value={draft?.description || ""}
                        onChange={(e) =>
                          setDraft((d) =>
                            d ? { ...d, description: e.target.value } : d
                          )
                        }
                      />
                      <p className="text-[10px] text-muted-foreground text-right">
                        {(draft?.description.length || 0)}/{DESC_LIMIT}
                      </p>
                    </>
                  ) : (
                    <span className="text-muted-foreground">
                      {r.description}
                    </span>
                  )}
                </div>

                {/* CREATED */}
                <div className="col-span-2 text-center text-muted-foreground">
                  {r.createdAt}
                </div>

                {/* UPDATED */}
                <div className="col-span-2 text-center text-muted-foreground">
                  {r.updatedAt}
                </div>

                {/* ACTIONS */}
                <div className="col-span-1 flex justify-center gap-2">
                  {editing ? (
                    <>
                      <Button size="icon" variant="ghost" onClick={saveEdit}>
                        <IconCheck className="size-5 text-green-600" />
                      </Button>

                      <Button size="icon" variant="ghost" onClick={cancelEdit}>
                        <IconX className="size-5 text-red-600" />
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => startEdit(r)}
                      >
                        <IconEdit className="size-5" />
                      </Button>

                      {/* ✅ DELETE CONFIRM */}
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => setDeleteId(r.id)}
                          >
                            <IconTrash className="size-5 text-red-600" />
                          </Button>
                        </AlertDialogTrigger>

                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Delete Event?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently
                              delete the event.
                            </AlertDialogDescription>
                          </AlertDialogHeader>

                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={confirmDelete}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}