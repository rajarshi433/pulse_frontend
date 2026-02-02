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
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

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

export type StatusRow = {
    id: string;
    displayName: string;
    statusName: string;
    initial: boolean;
    final: boolean;
    createdAt: string;
    updatedAt: string;
};

const DISPLAY_LIMIT = 50;
const STATUS_LIMIT = 30;

/* ====================================================== */

export default function StatusTable({ data }: { data: StatusRow[] }) {
    const [rows, setRows] = useState<StatusRow[]>(data);

    const [editingId, setEditingId] = useState<string | null>(null);
    const [draft, setDraft] = useState<StatusRow | null>(null);

    const [deleteId, setDeleteId] = useState<string | null>(null);

    /* ====================================================== */
    /* ------------------- CRUD HELPERS ---------------------- */
    /* ====================================================== */

    const startEdit = (row: StatusRow) => {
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
                          updatedAt: new Date().toISOString().split("T")[0],
                      }
                    : r,
            ),
        );

        cancelEdit();
    };

    /* ================= DELETE ================= */

    const confirmDelete = () => {
        if (!deleteId) return;
        setRows((prev) => prev.filter((r) => r.id !== deleteId));
        setDeleteId(null);
    };

    const addNew = () => {
        const now = new Date().toISOString().split("T")[0];

        const newRow: StatusRow = {
            id: crypto.randomUUID(),
            displayName: "",
            statusName: "",
            initial: false,
            final: false,
            createdAt: now,
            updatedAt: now,
        };

        setRows((prev) => [newRow, ...prev]);
        startEdit(newRow);
    };

    /* ====================================================== */
    /* --------------------- RENDER -------------------------- */
    /* ====================================================== */

    return (
        <>
            <div className="w-full bg-background shadow-sm">
                {/* ================= HEADER ================= */}
                <div className="flex items-center justify-between px-6 py-4 border-b bg-muted/20">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Lifecycle States
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Configure entry and exit nodes for the workflow
                            graph.
                        </p>
                    </div>

                    <Button onClick={addNew}>
                        <IconPlus className="size-4 mr-1" />
                        Add New Definition
                    </Button>
                </div>

                {/* ================= TABLE ================= */}
                <div className="overflow-x-auto">
                    <div className="min-w-[1100px]">
                        {/* HEADER */}
                        <div className="grid grid-cols-12 items-center text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b bg-muted/30 px-4 py-3">
                            <div className="col-span-3 text-center">
                                Display Name
                            </div>
                            <div className="col-span-3 text-center">
                                Status Name
                            </div>
                            <div className="col-span-1 text-center">
                                Initial
                            </div>
                            <div className="col-span-1 text-center">Final</div>
                            <div className="col-span-2 text-center">
                                Created
                            </div>
                            <div className="col-span-1 text-center">
                                Updated
                            </div>
                            <div className="col-span-1 text-center">
                                Actions
                            </div>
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
                                    transition={{ delay: i * 0.03 }}
                                    className="grid grid-cols-12 items-center px-4 py-3 border-b text-sm hover:bg-muted/40 transition hyphens-auto"
                                >
                                    {/* DISPLAY NAME */}
                                    <div className="col-span-3 px-2 text-center">
                                        {editing ? (
                                            <Input
                                                maxLength={DISPLAY_LIMIT}
                                                value={r.displayName}
                                                onChange={(e) =>
                                                    setDraft({
                                                        ...r,
                                                        displayName:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                        ) : (
                                            <span className="font-medium">
                                                {r.displayName}
                                            </span>
                                        )}
                                    </div>

                                    {/* STATUS NAME */}
                                    <div className="col-span-3 px-2 text-center">
                                        {editing ? (
                                            <Input
                                                maxLength={STATUS_LIMIT}
                                                value={r.statusName}
                                                onChange={(e) =>
                                                    setDraft({
                                                        ...r,
                                                        statusName:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                        ) : (
                                            <Badge variant="secondary">
                                                {r.statusName}
                                            </Badge>
                                        )}
                                    </div>

                                    {/* INITIAL */}
                                    <div className="col-span-1 flex justify-center">
                                        <Switch
                                            checked={r.initial}
                                            disabled={!editing}
                                            onCheckedChange={(v) =>
                                                setDraft((d) =>
                                                    d
                                                        ? { ...d, initial: v }
                                                        : d,
                                                )
                                            }
                                        />
                                    </div>

                                    {/* FINAL */}
                                    <div className="col-span-1 flex justify-center">
                                        <Switch
                                            checked={r.final}
                                            disabled={!editing}
                                            onCheckedChange={(v) =>
                                                setDraft((d) =>
                                                    d ? { ...d, final: v } : d,
                                                )
                                            }
                                        />
                                    </div>

                                    {/* CREATED */}
                                    <div className="col-span-2 text-center text-muted-foreground">
                                        {row.createdAt}
                                    </div>

                                    {/* UPDATED */}
                                    <div className="col-span-1 text-center text-muted-foreground">
                                        {row.updatedAt}
                                    </div>

                                    {/* ACTIONS */}
                                    <div className="col-span-1 flex justify-center gap-2">
                                        {editing ? (
                                            <>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={cancelEdit}
                                                >
                                                    <IconX className="size-4 text-red-500" />
                                                </Button>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={saveEdit}
                                                >
                                                    <IconCheck className="size-4 text-green-600" />
                                                </Button>
                                            </>
                                        ) : (
                                            <>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        startEdit(row)
                                                    }
                                                >
                                                    <IconEdit className="size-4" />
                                                </Button>

                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        setDeleteId(row.id)
                                                    }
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

            {/* ================= CONFIRM DELETE DIALOG ================= */}
            <AlertDialog
                open={!!deleteId}
                onOpenChange={() => setDeleteId(null)}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Status?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. The status will be
                            permanently removed.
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
    );
}
