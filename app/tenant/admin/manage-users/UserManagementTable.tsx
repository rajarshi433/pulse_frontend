"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
    IconChevronLeft,
    IconChevronRight,
    IconChevronsLeft,
    IconChevronsRight,
    IconEdit,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { Mail, User, ShieldCheck, ToggleLeft, Wand } from "lucide-react";
import UserEditDialog from "./UserEditDialog";

/* ================= TYPES ================= */

export type Role = {
    id: number;
    name: string;
};

export type UserRow = {
    id: string;
    name: string;
    email: string;
    isActive: boolean;
    roles: Role[];
};

/* ====================================================== */

export default function UserManagementTable({
    data,
    allRoles,
}: {
    data: UserRow[];
    allRoles: Role[];
}) {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const [editUser, setEditUser] = useState<UserRow | null>(null);
    const [dialogOpen, setDialogOpen] = useState(false);

    /* ================= PAGINATION ================= */

    const total = data.length;
    const totalPages = Math.ceil(total / pageSize);

    const pagedData = useMemo(() => {
        const start = (page - 1) * pageSize;
        return data.slice(start, start + pageSize);
    }, [data, page, pageSize]);

    /* ================= ACTION ================= */

    const openEdit = (row: UserRow) => {
        setEditUser(row);
        setDialogOpen(true);
    };

    /* ================= RENDER ================= */

    return (
        <div className="w-full rounded-md border bg-background shadow-sm">
            <div className="w-full overflow-x-auto">
                <div className="min-w-[1000px]">
                    {/* ================= HEADER ================= */}
                    <div className="grid grid-cols-12 items-center text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b bg-muted/30 px-4 py-3 text-center">
                        <div className="col-span-3 flex justify-center gap-1">
                            <User className="size-4" /> Name
                        </div>

                        <div className="col-span-3 flex justify-center gap-1">
                            <Mail className="size-4" /> Email
                        </div>

                        <div className="col-span-2 flex justify-center gap-1">
                            <ToggleLeft className="size-4" /> Active
                        </div>

                        <div className="col-span-3 flex justify-center gap-1">
                            <ShieldCheck className="size-4" /> Roles
                        </div>

                        <div className="col-span-1 flex justify-center gap-1">
                            <Wand className="size-4" /> Actions
                        </div>
                    </div>

                    {/* ================= ROWS ================= */}
                    {pagedData.map((row, i) => (
                        <motion.div
                            key={row.id}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="grid grid-cols-12 items-center px-4 py-3 border-b text-sm hover:bg-muted/40 transition-colors text-center"
                        >
                            <div className="col-span-3 font-medium">
                                {row.name}
                            </div>

                            <div className="col-span-3 text-muted-foreground">
                                {row.email}
                            </div>

                            <div className="col-span-2">
                                <Badge
                                    variant={
                                        row.isActive
                                            ? "secondary"
                                            : "destructive"
                                    }
                                >
                                    {row.isActive ? "Active" : "Disabled"}
                                </Badge>
                            </div>

                            <div className="col-span-3 flex justify-center flex-wrap gap-1">
                                {row.roles.map((r) => (
                                    <span
                                        key={r.id}
                                        className="px-2 py-0.5 text-xs rounded-full border bg-muted"
                                    >
                                        {r.name}
                                    </span>
                                ))}
                            </div>

                            <div className="col-span-1 flex justify-center">
                                <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => openEdit(row)}
                                    className="cursor-pointer"
                                >
                                    <IconEdit className="size-4" />
                                </Button>
                            </div>
                        </motion.div>
                    ))}

                    {/* ================= FOOTER ================= */}
                    <div className="flex items-center justify-end px-4 py-3 border-t bg-muted/20 gap-3">
                        <Select
                            value={String(pageSize)}
                            onValueChange={(v) => {
                                setPageSize(Number(v));
                                setPage(1);
                            }}
                        >
                            <SelectTrigger className="w-20">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="10">10</SelectItem>
                                <SelectItem value="25">25</SelectItem>
                                <SelectItem value="50">50</SelectItem>
                            </SelectContent>
                        </Select>

                        <span className="text-sm">
                            Page {page} of {totalPages}
                        </span>

                        <Button
                            size="icon"
                            variant={"outline"}
                            onClick={() => setPage(1)}
                            disabled={page === 1}
                        >
                            <IconChevronsLeft />
                        </Button>

                        <Button
                            size="icon"
                            variant={"outline"}
                            onClick={() => setPage((p) => p - 1)}
                            disabled={page === 1}
                        >
                            <IconChevronLeft />
                        </Button>

                        <Button
                            variant={"outline"}
                            size="icon"
                            onClick={() => setPage((p) => p + 1)}
                            disabled={page === totalPages}
                        >
                            <IconChevronRight />
                        </Button>

                        <Button
                            variant={"outline"}
                            size="icon"
                            onClick={() => setPage(totalPages)}
                            disabled={page === totalPages}
                        >
                            <IconChevronsRight />
                        </Button>
                    </div>
                </div>
            </div>
            {/* ================= DIALOG (FIXED) ================= */}
            <UserEditDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                user={editUser}
                roles={allRoles}
            />
        </div>
    );
}
