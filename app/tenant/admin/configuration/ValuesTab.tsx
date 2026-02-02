"use client";

import React, { useMemo, useState } from "react";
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
import { SearchableSelect } from "@/components/ui/searchable-select";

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

export type ValueRow = {
  id: string;
  parameter: string;
  value: string;
};

const VALUE_LIMIT = 120;

/* ====================================================== */

export default function ValuesTable({
  data,
  parameters,
}: {
  data: ValueRow[];
  parameters: string[];
}) {
  const [rows, setRows] = useState<ValueRow[]>(data);

  const [selectedParam, setSelectedParam] = useState<string>("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<ValueRow | null>(null);

  /* ✅ NEW — confirm delete */
  const [deleteId, setDeleteId] = useState<string | null>(null);

  /* ====================================================== */
  /* FILTER */
  /* ====================================================== */

  const visibleRows = useMemo(() => {
    if (!selectedParam) return [];
    return rows.filter((r) => r.parameter === selectedParam);
  }, [rows, selectedParam]);

  const paramOptions = parameters.map((p) => ({
    label: p,
    value: p,
  }));

  /* ====================================================== */
  /* CRUD */
  /* ====================================================== */

  const startEdit = (row: ValueRow) => {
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
      prev.map((r) => (r.id === draft.id ? draft : r))
    );

    cancelEdit();
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    setRows((prev) => prev.filter((r) => r.id !== deleteId));
    setDeleteId(null);
  };

  const addNew = () => {
    if (!selectedParam) return;

    const newRow: ValueRow = {
      id: crypto.randomUUID(),
      parameter: selectedParam,
      value: "",
    };

    setRows((prev) => [newRow, ...prev]);
    startEdit(newRow);
  };

  /* ====================================================== */
  /* UI */
  /* ====================================================== */

  return (
    <>
      <div className="w-full rounded-2xl border bg-background shadow-sm overflow-hidden">

        {/* ================= HEADER ================= */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b bg-muted/20 shrink-0">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold">Parameter Values</h2>
            <p className="text-sm text-muted-foreground">
              Manage allowed values per parameter
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <SearchableSelect
              className="h-9 w-56"
              value={selectedParam}
              onChange={setSelectedParam}
              options={paramOptions}
              placeholder="Select parameter"
            />

            <Button
              size="sm"
              disabled={!selectedParam}
              onClick={addNew}
              className="h-9 whitespace-nowrap"
            >
              <IconPlus className="size-4 mr-1" />
              Add New Value
            </Button>
          </div>
        </div>

        {/* ================= TABLE ================= */}
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">

            {!selectedParam && (
              <div className="py-16 text-center text-muted-foreground text-sm">
                Select a parameter to view values
              </div>
            )}

            {selectedParam && (
              <>
                {/* HEADER */}
                <div className="grid grid-cols-12 items-center text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b bg-muted/30 px-4 py-3">
                  <div className="col-span-10 text-center">Value</div>
                  <div className="col-span-2 text-center">Actions</div>
                </div>

                {/* ROWS */}
                {visibleRows.map((row, i) => {
                  const editing = editingId === row.id;
                  const r = editing ? draft! : row;

                  return (
                    <motion.div
                      key={row.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="grid grid-cols-12 items-center px-4 py-3 border-b text-sm hover:bg-muted/40 text-center hyphens-auto"
                    >
                      {/* VALUE */}
                      <div className="col-span-10 px-2">
                        {editing ? (
                          <div>
                            <Input
                              autoFocus
                              maxLength={VALUE_LIMIT}
                              value={r.value}
                              onChange={(e) =>
                                setDraft({
                                  ...r,
                                  value: e.target.value,
                                })
                              }
                            />
                            <p className="text-xs text-muted-foreground text-right">
                              {r.value.length}/{VALUE_LIMIT}
                            </p>
                          </div>
                        ) : (
                          <span className="font-medium">{r.value}</span>
                        )}
                      </div>

                      {/* ACTIONS */}
                      <div className="col-span-2 flex justify-center gap-2">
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
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => startEdit(row)}
                            >
                              <IconEdit className="size-4" />
                            </Button>

                            {/* ✅ confirm delete */}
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

                {visibleRows.length === 0 && (
                  <div className="py-10 text-center text-muted-foreground text-sm">
                    No values defined for this parameter
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* ================================================== */}
      {/* CONFIRM DELETE DIALOG */}
      {/* ================================================== */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Value?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The value will be permanently removed.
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