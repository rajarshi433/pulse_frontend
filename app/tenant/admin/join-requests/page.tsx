"use client";

import { useState } from "react";
import JoinRequestsTable from "./JoinRequestsTable";
import RoleDialog from "./RoleDialog";

/* =========================================
   MOCK DATA (replace with API later)
========================================= */

const mockData = [
    {
        id: 1,
        createdAt: "2026-12-23 12:10:33",
        expiresAt: "2026-12-24 12:10:33",
        user: {
            id: 12,
            fullName: "John Doe",
            email: "john@gmail.com",
        },
    },
    {
        id: 2,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 3,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 4,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 5,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 6,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 7,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 8,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 9,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 10,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 11,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 12,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 13,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
    {
        id: 14,
        createdAt: "2026-12-23 09:00:00",
        expiresAt: "2026-12-25 12:10:33",
        user: {
            id: 13,
            fullName: "Alice Smith",
            email: "alice@gmail.com",
        },
    },
];

export default function Page() {
    const [rows, setRows] = useState(mockData);
    const [selected, setSelected] = useState<number[]>([]);
    const [dialogIds, setDialogIds] = useState<number[] | null>(null);

    /* ===============================
     Selection
  =============================== */

    const toggleRow = (id: number) => {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        );
    };

    const toggleAll = () => {
        if (selected.length === rows.length) setSelected([]);
        else setSelected(rows.map((r) => r.id));
    };

    /* ===============================
     Accept / Reject
  =============================== */

    const openAcceptDialog = (ids: number[]) => {
        setDialogIds(ids);
    };

    const acceptUsers = (role: string) => {
        console.log("Accepted:", dialogIds, "Role:", role);

        setRows((prev) => prev.filter((r) => !dialogIds?.includes(r.id)));

        setSelected([]);
        setDialogIds(null);
    };

    const rejectUsers = (ids: number[]) => {
        setRows((prev) => prev.filter((r) => !ids.includes(r.id)));
        setSelected([]);
    };

    return (
        <div className="flex flex-1 flex-col mr-2">
            <div className="@container/main flex flex-1 flex-col gap-2">
                <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                    <JoinRequestsTable
                        data={rows}
                        selected={selected}
                        toggleRow={toggleRow}
                        toggleAll={toggleAll}
                        openAcceptDialog={openAcceptDialog}
                        rejectUsers={rejectUsers}
                    />

                    <RoleDialog
                        open={!!dialogIds}
                        onClose={() => setDialogIds(null)}
                        onConfirm={acceptUsers}
                    />
                </div>
            </div>
        </div>
    );
}
