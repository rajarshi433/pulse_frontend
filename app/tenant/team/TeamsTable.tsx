"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
    IconChevronLeft,
    IconChevronRight,
    IconChevronsLeft,
    IconChevronsRight,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { Mail, User, ShieldCheck, ToggleLeft } from "lucide-react";
import Link from "next/link";

/* ================= TYPES ================= */

export type Role = {
    id: number;
    name: string;
};

export type TeamUserRow = {
    id: string;
    name: string;
    email: string;
    isActive: boolean;
    roles: Role[];
};

/* ====================================================== */

export default function TeamsTable({ data }: { data: TeamUserRow[] }) {
    /* ================= PAGINATION ================= */

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const total = data.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    const pagedData = useMemo(() => {
        const start = (page - 1) * pageSize;
        return data.slice(start, start + pageSize);
    }, [data, page, pageSize]);

    /* ====================================================== */

    return (
        <div className="w-full rounded-md border bg-background shadow-sm">
            <div className="w-full overflow-x-auto">
                <div className="min-w-[1000px]">
                    {/* ================= HEADER ================= */}
                    <div className="grid grid-cols-12 items-center text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b bg-muted/30 px-4 py-3 text-center">
                        <div className="col-span-3 flex justify-center gap-1">
                            <User className="size-4" />
                            Name
                        </div>

                        <div className="col-span-3 flex justify-center gap-1">
                            <Mail className="size-4" />
                            Email
                        </div>

                        <div className="col-span-2 flex justify-center gap-1">
                            <ToggleLeft className="size-4" />
                            Active
                        </div>

                        <div className="col-span-4 flex justify-center gap-1">
                            <ShieldCheck className="size-4" />
                            Roles
                        </div>
                    </div>

                    {/* ================= ROWS ================= */}
                    <div className="max-h-[560px] overflow-y-auto">
                        {pagedData.map((row, i) => (
                            <Link href={"/tenant/user-profile"} key={i}>
                                <motion.div
                                    key={row.id}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.03 }}
                                    className="
                                grid grid-cols-12 items-center
                                px-4 py-3 border-b text-sm
                                hover:bg-muted/40 transition-colors
                                text-center
                                "
                                >
                                    {/* Name */}
                                    <div className="col-span-3 font-medium truncate">
                                        {row.name}
                                    </div>

                                    {/* Email */}
                                    <div className="col-span-3 text-muted-foreground truncate">
                                        {row.email}
                                    </div>

                                    {/* Active */}
                                    <div className="col-span-2">
                                        <Badge
                                            variant={
                                                row.isActive
                                                    ? "secondary"
                                                    : "destructive"
                                            }
                                        >
                                            {row.isActive
                                                ? "Active"
                                                : "Disabled"}
                                        </Badge>
                                    </div>

                                    {/* Roles */}
                                    <div className="col-span-4 flex justify-center flex-wrap gap-1">
                                        {row.roles.map((r) => (
                                            <span
                                                key={r.id}
                                                className="
                                                px-2 py-0.5 text-xs
                                                rounded-full border bg-muted
                                            "
                                            >
                                                {r.name}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </Link>
                        ))}

                        {pagedData.length === 0 && (
                            <div className="py-16 text-center text-sm text-muted-foreground">
                                No users found
                            </div>
                        )}
                    </div>

                    {/* ================= FOOTER ================= */}
                    <div className="flex items-center justify-end px-4 py-3 border-t bg-muted/20 gap-3">
                        {/* rows per page */}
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
                                <SelectItem value="100">100</SelectItem>
                            </SelectContent>
                        </Select>

                        {/* page text */}
                        <span className="text-sm font-medium">
                            Page {page} of {totalPages}
                        </span>

                        {/* controls */}
                        <Button
                            size="icon"
                            variant="outline"
                            onClick={() => setPage(1)}
                            disabled={page === 1}
                        >
                            <IconChevronsLeft />
                        </Button>

                        <Button
                            size="icon"
                            variant="outline"
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page === 1}
                        >
                            <IconChevronLeft />
                        </Button>

                        <Button
                            size="icon"
                            variant="outline"
                            onClick={() =>
                                setPage((p) => Math.min(totalPages, p + 1))
                            }
                            disabled={page === totalPages}
                        >
                            <IconChevronRight />
                        </Button>

                        <Button
                            size="icon"
                            variant="outline"
                            onClick={() => setPage(totalPages)}
                            disabled={page === totalPages}
                        >
                            <IconChevronsRight />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
