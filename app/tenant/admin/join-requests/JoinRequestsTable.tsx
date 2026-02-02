"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
    IconCheck,
    IconChevronLeft,
    IconChevronRight,
    IconChevronsLeft,
    IconChevronsRight,
    IconX,
} from "@tabler/icons-react";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import RoleDialog from "./RoleDialog";
import RejectConfirmDialog from "./RejectConfirmDialog";

import {
    CircleCheck,
    CircleX,
    Clock7,
    ClockFading,
    Mail,
    User,
    Wand,
} from "lucide-react";
import { Field, FieldLabel } from "@/components/ui/field";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

/* ====================================================== */

type User = {
    id: number;
    fullName: string;
    email: string;
};

type Row = {
    id: number;
    createdAt: string;
    expiresAt: string;
    user: User;
};

/* ====================================================== */

const roles = [
    { id: 1, name: "Admin", description: "Full access" },
    { id: 2, name: "Superuser", description: "Manage users" },
    { id: 3, name: "Reviewer", description: "Read only" },
];

/* ====================================================== */

export default function JoinRequestsTable({ data }: { data: Row[] }) {
    /* ================= STATE ================= */

    const [selected, setSelected] = useState<number[]>([]);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [bulkMode, setBulkMode] = useState(false);
    const [activeRow, setActiveRow] = useState<Row | null>(null);

    const [rejectOpen, setRejectOpen] = useState(false);
    const [rejectIds, setRejectIds] = useState<number[]>([]);

    /* ⭐ PAGINATION */
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    /* ================= PAGINATION LOGIC ================= */

    const total = data.length;
    const totalPages = Math.ceil(total / pageSize);

    const pagedData = useMemo(() => {
        const start = (page - 1) * pageSize;
        return data.slice(start, start + pageSize);
    }, [data, page, pageSize]);

    const startIndex = (page - 1) * pageSize + 1;
    const endIndex = Math.min(page * pageSize, total);

    /* ================= SELECTION ================= */

    const toggle = (id: number) => {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        );
    };

    const toggleAll = () => {
        const pageIds = pagedData.map((r) => r.id);

        const allSelected = pageIds.every((id) => selected.includes(id));

        if (allSelected) {
            setSelected((prev) => prev.filter((id) => !pageIds.includes(id)));
        } else {
            setSelected((prev) => [...new Set([...prev, ...pageIds])]);
        }
    };

    /* ================= ACTIONS ================= */

    const openSingle = (row: Row) => {
        setBulkMode(false);
        setActiveRow(row);
        setDialogOpen(true);
    };

    const openBulk = () => {
        setBulkMode(true);
        setDialogOpen(true);
    };

    const reject = (ids: number[]) => {
        setRejectIds(ids);
        setRejectOpen(true);
    };

    /* ⭐ reset selection when page changes */
    const changePage = (p: number) => {
        setSelected([]);
        setPage(p);
    };

    /* ================= RENDER ================= */

    return (
        <div className="w-full rounded-md border bg-background shadow-sm">
            <div className="w-full overflow-x-auto">
                <div className="min-w-[1000px]">
                    {/* ================= HEADER ACTION BAR ================= */}
                    {selected.length > 0 && (
                        <div className="flex items-center justify-between px-5 py-3 border-b bg-muted/40">
                            <span className="text-sm font-medium">
                                {selected.length} selected
                            </span>

                            <div className="flex gap-2">
                                <Button size="lg" onClick={openBulk}>
                                    <IconCheck className="size-4" />
                                    ACCEPT
                                </Button>

                                <Button
                                    size="lg"
                                    variant="destructive"
                                    onClick={() => reject(selected)}
                                >
                                    <IconX className="size-4" />
                                    REJECT
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* ================= TABLE ================= */}
                    <div className="overflow-x-auto">
                        {/* HEADER */}
                        <div className="grid grid-cols-12 items-center text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b bg-muted/30 px-4 py-3">
                            <div className="col-span-1">
                                <Checkbox
                                    checked={pagedData.every((r) =>
                                        selected.includes(r.id),
                                    )}
                                    onCheckedChange={toggleAll}
                                />
                            </div>

                            <div className="col-span-3 m-auto flex items-center gap-1">
                                <User className="size-4" /> Name
                            </div>

                            <div className="col-span-3 m-auto flex items-center gap-1">
                                <Mail className="size-4" /> Email
                            </div>

                            <div className="col-span-2 m-auto flex items-center gap-1">
                                <Clock7 className="size-4" /> Created At
                            </div>

                            <div className="col-span-2 m-auto flex items-center gap-1">
                                <ClockFading className="size-4" /> Expires
                            </div>

                            <div className="col-span-1 m-auto flex items-center gap-1">
                                <Wand className="size-4" /> Actions
                            </div>
                        </div>

                        {/* ROWS */}
                        {pagedData.map((row, i) => (
                            <motion.div
                                key={row.id}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.03 }}
                                className="grid grid-cols-12 items-center px-4 py-3 border-b text-sm hover:bg-muted/40 transition-colors"
                            >
                                <div className="col-span-1">
                                    <Checkbox
                                        checked={selected.includes(row.id)}
                                        onCheckedChange={() => toggle(row.id)}
                                    />
                                </div>

                                <div className="col-span-3 m-auto font-medium">
                                    {row.user.fullName}
                                </div>

                                <div className="col-span-3 m-auto text-muted-foreground">
                                    {row.user.email}
                                </div>

                                <div className="col-span-2 m-auto">
                                    <Badge variant="secondary">
                                        {row.createdAt}
                                    </Badge>
                                </div>

                                <div className="col-span-2 m-auto">
                                    <Badge variant="outline">
                                        {row.expiresAt}
                                    </Badge>
                                </div>

                                <div className="col-span-1 flex justify-end gap-2">
                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        onClick={() => openSingle(row)}
                                    >
                                        <CircleCheck className="size-5 text-green-600" />
                                    </Button>

                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        onClick={() => reject([row.id])}
                                    >
                                        <CircleX className="size-5 text-red-600" />
                                    </Button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* ================= FOOTER (PAGINATION) ================= */}
                    <div className="flex items-center justify-end px-4 py-3 border-t bg-muted/20">
                        <div className="flex w-full items-center gap-8 lg:w-fit">
                            {/* Rows per page */}
                            <div className="hidden items-center gap-2 lg:flex">
                                <span className="text-sm text-muted-foreground">
                                    Rows per page
                                </span>

                                <Select
                                    value={String(pageSize)}
                                    onValueChange={(value) => {
                                        setPageSize(Number(value));
                                        setPage(1);
                                    }}
                                >
                                    <SelectTrigger className="w-20">
                                        <SelectValue />
                                    </SelectTrigger>

                                    <SelectContent align="start">
                                        <SelectItem value="10">10</SelectItem>
                                        <SelectItem value="25">25</SelectItem>
                                        <SelectItem value="50">50</SelectItem>
                                        <SelectItem value="100">100</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Page text */}
                            <div className="flex items-center justify-center text-sm font-medium">
                                Page {page} of {totalPages}
                            </div>

                            {/* Controls */}
                            <div className="ml-auto flex items-center gap-2 lg:ml-0">
                                {/* First */}
                                <Button
                                    variant="outline"
                                    className="hidden h-8 w-8 p-0 lg:flex"
                                    onClick={() => changePage(1)}
                                    disabled={page === 1}
                                >
                                    <IconChevronsLeft className="size-4" />
                                </Button>

                                {/* Prev */}
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="size-8"
                                    onClick={() =>
                                        changePage(Math.max(page - 1, 1))
                                    }
                                    disabled={page === 1}
                                >
                                    <IconChevronLeft className="size-4" />
                                </Button>

                                {/* Next */}
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="size-8"
                                    onClick={() =>
                                        changePage(
                                            Math.min(page + 1, totalPages),
                                        )
                                    }
                                    disabled={page === totalPages}
                                >
                                    <IconChevronRight className="size-4" />
                                </Button>

                                {/* Last */}
                                <Button
                                    variant="outline"
                                    className="hidden size-8 lg:flex"
                                    size="icon"
                                    onClick={() => changePage(totalPages)}
                                    disabled={page === totalPages}
                                >
                                    <IconChevronsRight className="size-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ================= DIALOGS ================= */}
                <RoleDialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    users={
                        bulkMode
                            ? data.filter((r) => selected.includes(r.id))
                            : activeRow
                              ? [activeRow]
                              : []
                    }
                    roles={roles}
                />

                <RejectConfirmDialog
                    open={rejectOpen}
                    onOpenChange={setRejectOpen}
                    count={rejectIds.length}
                    onConfirm={() => console.log("Rejected →", rejectIds)}
                />
            </div>
        </div>
    );
}
