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

export type ParameterRow = {
  id: string;
  parameterName: string;
  workspace: string;
  dataType: string;
  fieldType: string;
  length: number;
  groupNo: number;
  groupPriority: number;
  parameterPriority: number;
  isEditable: boolean;
  isRequired: boolean;
  createdAt: string;
  updatedAt: string;
};

/* ====================================================== */

const NAME_LIMIT = 40;

const WORKSPACES = ["DEV", "QA", "PROD"];
const DATA_TYPES = ["String", "Number", "Boolean", "Date"];
const FIELD_TYPES = ["Text", "Textarea", "Dropdown", "Checkbox"];

/* ====================================================== */

export default function ParametersTable({ data }: { data: ParameterRow[] }) {
  const [rows, setRows] = useState<ParameterRow[]>(data);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<ParameterRow | null>(null);

  /* ✅ NEW — confirm delete */
  const [deleteId, setDeleteId] = useState<string | null>(null);

  /* ====================================================== */
  /* CRUD */
  /* ====================================================== */

  const startEdit = (row: ParameterRow) => {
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

  const confirmDelete = () => {
    if (!deleteId) return;
    setRows((prev) => prev.filter((r) => r.id !== deleteId));
    setDeleteId(null);
  };

  const addNew = () => {
    const now = new Date().toISOString().split("T")[0];

    const newRow: ParameterRow = {
      id: crypto.randomUUID(),
      parameterName: "",
      workspace: "DEV",
      dataType: "String",
      fieldType: "Text",
      length: 0,
      groupNo: 0,
      groupPriority: 0,
      parameterPriority: 0,
      isEditable: true,
      isRequired: false,
      createdAt: now,
      updatedAt: now,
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

        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-muted/20 shrink-0">
          <div>
            <h2 className="text-lg font-semibold">Parameters</h2>
            <p className="text-sm text-muted-foreground">
              Configure request/response parameters.
            </p>
          </div>

          <Button onClick={addNew}>
            <IconPlus className="size-4 mr-1" />
            Add Parameter
          </Button>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <div className="min-w-[1500px]">

            {/* HEADER */}
            <div className="grid grid-cols-14 items-center text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b bg-muted/30 px-4 py-3">
              <div className="col-span-2 text-center">Name</div>
              <div className="col-span-1 text-center">Workspace</div>
              <div className="col-span-1 text-center">Type</div>
              <div className="col-span-1 text-center">Field</div>
              <div className="col-span-1 text-center">Len</div>
              <div className="col-span-1 text-center">Grp #</div>
              <div className="col-span-1 text-center">Grp Pri</div>
              <div className="col-span-1 text-center">Param Pri</div>
              <div className="col-span-1 text-center">Editable</div>
              <div className="col-span-1 text-center">Required</div>
              <div className="col-span-1 text-center">Created</div>
              <div className="col-span-1 text-center">Updated</div>
              <div className="col-span-1 text-center">Actions</div>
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
                  className="grid grid-cols-14 items-center px-4 py-3 border-b text-sm hover:bg-muted/40 text-center hyphens-auto"
                >
                  {/* NAME */}
                  <div className="col-span-2 px-2">
                    {editing ? (
                      <Input
                        maxLength={NAME_LIMIT}
                        value={r.parameterName}
                        onChange={(e) =>
                          setDraft({ ...r, parameterName: e.target.value })
                        }
                      />
                    ) : (
                      <span className="font-medium">{row.parameterName}</span>
                    )}
                  </div>

                  {/* DROPDOWNS */}
                  {[
                    ["workspace", WORKSPACES],
                    ["dataType", DATA_TYPES],
                    ["fieldType", FIELD_TYPES],
                  ].map(([key, options]) => (
                    <div key={key} className="col-span-1 px-2 text-center">
                      {editing ? (
                        <Select
                          value={(r as any)[key]}
                          onValueChange={(v) =>
                            setDraft({ ...r, [key]: v })
                          }
                        >
                          <SelectTrigger className="h-8">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {options.map((o) => (
                              <SelectItem key={o} value={o}>
                                {o}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Badge variant="secondary">{(row as any)[key]}</Badge>
                      )}
                    </div>
                  ))}

                  {/* NUMBERS */}
                  {[
                    "length",
                    "groupNo",
                    "groupPriority",
                    "parameterPriority",
                  ].map((k) => (
                    <div key={k} className="col-span-1 text-center">
                      {editing ? (
                        <Input
                          type="number"
                          value={(r as any)[k]}
                          onChange={(e) =>
                            setDraft({ ...r, [k]: +e.target.value })
                          }
                        />
                      ) : (
                        row[k as keyof ParameterRow]
                      )}
                    </div>
                  ))}

                  {/* SWITCHES */}
                  <div className="col-span-1 flex justify-center">
                    <Switch
                      checked={r.isEditable}
                      disabled={!editing}
                      onCheckedChange={(v) =>
                        setDraft({ ...r, isEditable: v })
                      }
                    />
                  </div>

                  <div className="col-span-1 flex justify-center">
                    <Switch
                      checked={r.isRequired}
                      disabled={!editing}
                      onCheckedChange={(v) =>
                        setDraft({ ...r, isRequired: v })
                      }
                    />
                  </div>

                  {/* DATES */}
                  <div className="col-span-1 text-center text-muted-foreground">
                    {row.createdAt}
                  </div>

                  <div className="col-span-1 text-center text-muted-foreground">
                    {row.updatedAt}
                  </div>

                  {/* ACTIONS */}
                  <div className="col-span-1 flex justify-center gap-2">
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
          </div>
        </div>
      </div>

      {/* ================================================== */}
      {/* CONFIRM DIALOG */}
      {/* ================================================== */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Parameter?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The parameter will be permanently removed.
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