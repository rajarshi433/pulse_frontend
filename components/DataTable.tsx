"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    useReactTable,
} from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
    SelectGroup,
} from "@/components/ui/select";

import {
    IconChevronLeft,
    IconChevronRight,
    IconChevronsLeft,
    IconChevronsRight,
} from "@tabler/icons-react";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "./ui/pagination";
import { Field, FieldLabel } from "./ui/field";
import { AnimatePresence, motion } from 'framer-motion';

/* ---------------- schema ---------------- */

export const issueSchema = z.object({
    issueId: z.string(),
    title: z.string(),
    status: z.string(),
    createdAt: z.string(),
    createdBy: z.string(),
    pendingWith: z.string(),
});

export type Issue = z.infer<typeof issueSchema>;

/* ---------------- helpers ---------------- */

function statusVariant(status: string) {
    switch (status.toLowerCase()) {
        case "done":
            return "secondary";
        case "in-progress":
            return "default";
        case "blocked":
            return "destructive";
        default:
            return "outline";
    }
}

/* ---------------- component ---------------- */

export function DataTable({ data }: { data: Issue[] }) {
    const router = useRouter();

    /* pagination state (FIXED) */
    const [pagination, setPagination] = React.useState({
        pageIndex: 0,
        pageSize: 10,
    });

    /* columns */
    const columns = React.useMemo<ColumnDef<Issue>[]>(
        () => [
            {
                accessorKey: "issueId",
                header: "ID",
                size: 150,
                cell: ({ row }) => (
                    <span className="font-mono text-muted-foreground truncate inline-flex items-center px-2 py-1  text-fg-brand-strong text-sm font-medium rounded bg-[#5DA600] text-white w-fit">
                        {row.original.issueId}
                    </span>
                ),
            },
            {
                accessorKey: "title",
                header: "TITLE",
                size: 360,
                cell: ({ row }) => (
                    <span className="font-medium truncate block">
                        {row.original.title}
                    </span>
                ),
            },
            {
                accessorKey: "status",
                header: "STATUS",
                size: 150,
                cell: ({ row }) => (
                    <span className="truncate block">
                        {row.original.status}
                    </span>
                ),
            },
            {
                accessorKey: "createdAt",
                header: "CREATED AT",
                size: 120,
                cell: ({ row }) => (
                    <span className="font-medium truncate block">
                        {row.original.createdAt}
                    </span>
                ),
            },
            {
                accessorKey: "createdBy",
                header: "CREATED BY",
                size: 130,
                cell: ({ row }) => (
                    <span className="font-medium truncate block">
                        {row.original.createdBy}
                    </span>
                ),
            },
            {
                accessorKey: "pendingWith",
                header: "PENDING WITH",
                size: 130,
                cell: ({ row }) => (
                    <span className="font-medium truncate block">
                        {row.original.pendingWith}
                    </span>
                ),
            },
        ],
        [],
    );

    const table = useReactTable({
        data,
        columns,
        state: { pagination }, // ✅ required
        onPaginationChange: setPagination, // ✅ required
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    });

    /* ---------------- UI ---------------- */

    return (
        <div className="space-y-5 space-x-2 w-full">
            {/* container */}
            <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
                <Table className="table-fixed w-full">
                    {/* header */}
                    <TableHeader className="bg-muted sticky top-0 z-10">
                        {table.getHeaderGroups().map((group) => (
                            <TableRow
                                key={group.id}
                            >
                                {group.headers.map((header) => (
                                    <TableHead
                                        key={header.id}
                                        style={{ width: header.getSize() }}
                                        className="h-12 align-middle font-semibold text-center"
                                    >
                                        {flexRender(
                                            header.column.columnDef.header,
                                            header.getContext(),
                                        )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    {/* body */}
                    <AnimatePresence mode="wait">
  <motion.tbody
    key={table.getState().pagination.pageIndex} // ⭐ triggers animation on page change
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.25, ease: "easeOut" }}
  >
    {table.getRowModel().rows.map((row, rowIndex) => (
      <motion.tr
        key={row.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: rowIndex * 0.03 }}
        onClick={() =>
          router.push(`/dashboard/${row.original.issueId}`)
        }
        className="
          cursor-pointer
          hover:bg-muted/60
          transition-colors
          align-middle
          h-14
        "
      >
        {row.getVisibleCells().map((cell) => (
          <TableCell
            key={cell.id}
            className="text-center align-middle"
          >
            {flexRender(
              cell.column.columnDef.cell,
              cell.getContext(),
            )}
          </TableCell>
        ))}
      </motion.tr>
    ))}
  </motion.tbody>
</AnimatePresence>
                </Table>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end px-4">
                <div className="flex w-full items-center gap-8 lg:w-fit">
                    <Field
                        orientation="horizontal"
                        className="w-fit hidden lg:flex"
                    >
                        <FieldLabel htmlFor="select-rows-per-page">
                            Rows per page
                        </FieldLabel>
                        <Select
                            defaultValue={pagination.pageSize.toString()}
                            value={String(table.getState().pagination.pageSize)}
                            onValueChange={(value) => {
                                table.setPageSize(Number(value));
                            }}
                        >
                            <SelectTrigger
                                className="w-20"
                                id="select-rows-per-page"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent align="start">
                                <SelectGroup>
                                    <SelectItem value="10">10</SelectItem>
                                    <SelectItem value="25">25</SelectItem>
                                    <SelectItem value="50">50</SelectItem>
                                    <SelectItem value="100">100</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Field>
                    <div className="flex w-fit items-center justify-center text-sm font-medium">
                        Page {table.getState().pagination.pageIndex + 1} of{" "}
                        {table.getPageCount()}
                    </div>
                    <div className="ml-auto flex items-center gap-2 lg:ml-0">
                        <Button
                            variant="outline"
                            className="hidden h-8 w-8 p-0 lg:flex"
                            onClick={() => table.setPageIndex(0)}
                            disabled={!table.getCanPreviousPage()}
                        >
                            <span className="sr-only">Go to first page</span>
                            <IconChevronsLeft />
                        </Button>
                        <Button
                            variant="outline"
                            className="size-8"
                            size="icon"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            <span className="sr-only">Go to previous page</span>
                            <IconChevronLeft />
                        </Button>
                        <Button
                            variant="outline"
                            className="size-8"
                            size="icon"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            <span className="sr-only">Go to next page</span>
                            <IconChevronRight />
                        </Button>
                        <Button
                            variant="outline"
                            className="hidden size-8 lg:flex"
                            size="icon"
                            onClick={() =>
                                table.setPageIndex(table.getPageCount() - 1)
                            }
                            disabled={!table.getCanNextPage()}
                        >
                            <span className="sr-only">Go to last page</span>
                            <IconChevronsRight />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
