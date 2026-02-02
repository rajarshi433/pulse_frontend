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

export type WorkspaceRow = {
    id: string;
    name: string;
    description: string;
    prefix: string;
    suffix: string;
    isActive: boolean;
    sequence: number;
    createdAt: string;
    updatedAt: string;
};

/* limits */
const NAME_LIMIT = 40;
const DESC_LIMIT = 80;
const PREFIX_LIMIT = 10;
const SUFFIX_LIMIT = 10;

/* ====================================================== */

export default function WorkspaceTable({ data }: { data: WorkspaceRow[] }) {
    const [rows, setRows] = useState<WorkspaceRow[]>(data);

    const [editingId, setEditingId] = useState<string | null>(null);
    const [draft, setDraft] = useState<WorkspaceRow | null>(null);

    /* ✅ confirm dialog state */
    const [deleteId, setDeleteId] = useState<string | null>(null);

    /* ====================================================== */
    /* ================= ADD ================= */
    /* ====================================================== */

    const addRow = () => {
        const id = crypto.randomUUID();

        const newRow: WorkspaceRow = {
            id,
            name: "",
            description: "",
            prefix: "",
            suffix: "",
            isActive: true,
            sequence: rows.length + 1,
            createdAt: new Date().toISOString().slice(0, 10),
            updatedAt: new Date().toISOString().slice(0, 10),
        };

        setRows((p) => [newRow, ...p]);
        setEditingId(id);
        setDraft(newRow);
    };

    /* ====================================================== */
    /* ================= EDIT ================= */
    /* ====================================================== */

    const startEdit = (row: WorkspaceRow) => {
        setEditingId(row.id);
        setDraft({ ...row });
    };

    const cancelEdit = () => {
        if (draft && !draft.name) {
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
                    : r,
            ),
        );

        setEditingId(null);
        setDraft(null);
    };

    /* ====================================================== */
    /* ================= DELETE ================= */
    /* ====================================================== */

    const confirmDelete = () => {
        if (!deleteId) return;
        setRows((p) => p.filter((r) => r.id !== deleteId));
        setDeleteId(null);
    };

    /* ====================================================== */
    /* ================= CELL INPUT ================= */
    /* ====================================================== */

    const CellInput = ({
        value,
        limit,
        onChange,
    }: {
        value: string;
        limit: number;
        onChange: (v: string) => void;
    }) => (
        <div>
            <Input
                maxLength={limit}
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
            <p className="text-[10px] text-muted-foreground text-right">
                {value.length}/{limit}
            </p>
        </div>
    );

    /* ====================================================== */
    /* ================= RENDER ================= */
    /* ====================================================== */

    return (
        <>
            <div className="w-full rounded-md border bg-background shadow-sm">
                {/* ================= HEADER ================= */}
                <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/20">
                    <div>
                        <h2 className="font-semibold text-lg">Workspaces</h2>
                        <p className="text-xs text-muted-foreground">
                            Manage workspace definitions
                        </p>
                    </div>

                    <Button onClick={addRow} className="gap-2">
                        <IconPlus className="size-4" />
                        Add New Workspace
                    </Button>
                </div>

                {/* ================= TABLE ================= */}
                <div className="overflow-x-auto">
                    <div className="min-w-[1200px]">
                        {/* HEADER */}
                        <div className="grid grid-cols-12 items-center text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b bg-muted/30 px-4 py-3">
                            <div className="col-span-2 text-center">Name</div>
                            <div className="col-span-3 text-center">
                                Description
                            </div>
                            <div className="col-span-1 text-center">Prefix</div>
                            <div className="col-span-1 text-center">Suffix</div>
                            <div className="col-span-1 text-center">Active</div>
                            <div className="col-span-1 text-center">Seq</div>
                            <div className="col-span-1 text-center">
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
                                    {/* NAME */}
                                    <div className="col-span-2 px-2 text-center">
                                        {editing ? (
                                            <CellInput
                                                value={draft?.name || ""}
                                                limit={NAME_LIMIT}
                                                onChange={(v) =>
                                                    setDraft((d) =>
                                                        d
                                                            ? { ...d, name: v }
                                                            : d,
                                                    )
                                                }
                                            />
                                        ) : (
                                            <span className="font-medium">
                                                {r.name}
                                            </span>
                                        )}
                                    </div>

                                    {/* DESCRIPTION */}
                                    <div className="col-span-3 px-2 text-center">
                                        {editing ? (
                                            <CellInput
                                                value={draft?.description || ""}
                                                limit={DESC_LIMIT}
                                                onChange={(v) =>
                                                    setDraft((d) =>
                                                        d
                                                            ? {
                                                                  ...d,
                                                                  description:
                                                                      v,
                                                              }
                                                            : d,
                                                    )
                                                }
                                            />
                                        ) : (
                                            <span className="text-muted-foreground">
                                                {r.description}
                                            </span>
                                        )}
                                    </div>

                                    {/* PREFIX */}
                                    <div className="col-span-1 px-2 text-center">
                                        {editing ? (
                                            <CellInput
                                                value={draft?.prefix || ""}
                                                limit={PREFIX_LIMIT}
                                                onChange={(v) =>
                                                    setDraft((d) =>
                                                        d
                                                            ? {
                                                                  ...d,
                                                                  prefix: v,
                                                              }
                                                            : d,
                                                    )
                                                }
                                            />
                                        ) : (
                                            <span className="font-mono">
                                                {r.prefix}
                                            </span>
                                        )}
                                    </div>

                                    {/* SUFFIX */}
                                    <div className="col-span-1 px-2 text-center">
                                        {editing ? (
                                            <CellInput
                                                value={draft?.suffix || ""}
                                                limit={SUFFIX_LIMIT}
                                                onChange={(v) =>
                                                    setDraft((d) =>
                                                        d
                                                            ? {
                                                                  ...d,
                                                                  suffix: v,
                                                              }
                                                            : d,
                                                    )
                                                }
                                            />
                                        ) : (
                                            <span className="font-mono">
                                                {r.suffix}
                                            </span>
                                        )}
                                    </div>

                                    {/* ACTIVE */}
                                    <div className="col-span-1 flex justify-center">
                                        {editing ? (
                                            <Switch
                                                checked={draft?.isActive}
                                                onCheckedChange={(v) =>
                                                    setDraft((d) =>
                                                        d
                                                            ? {
                                                                  ...d,
                                                                  isActive: v,
                                                              }
                                                            : d,
                                                    )
                                                }
                                            />
                                        ) : (
                                            <span
                                                className={`px-2 py-1 rounded text-xs ${
                                                    r.isActive
                                                        ? "bg-green-500/15 text-green-600"
                                                        : "bg-red-500/15 text-red-600"
                                                }`}
                                            >
                                                {r.isActive
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>
                                        )}
                                    </div>

                                    {/* READ ONLY */}
                                    <div className="col-span-1 text-center text-muted-foreground">
                                        {r.sequence}
                                    </div>

                                    <div className="col-span-1 text-center text-muted-foreground">
                                        {r.createdAt}
                                    </div>

                                    <div className="col-span-1 text-center text-muted-foreground">
                                        {r.updatedAt}
                                    </div>

                                    {/* ACTIONS */}
                                    <div className="col-span-1 flex justify-center gap-2">
                                        {editing ? (
                                            <>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={saveEdit}
                                                >
                                                    <IconCheck className="size-5 text-green-600" />
                                                </Button>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={cancelEdit}
                                                >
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

                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        setDeleteId(r.id)
                                                    }
                                                >
                                                    <IconTrash className="size-5 text-red-600" />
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
                        <AlertDialogTitle>Delete Workspace?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. The workspace will be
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
