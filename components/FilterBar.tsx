"use client";

import { useIssueFilterStore } from "@/stores/issueFilterStore";
import { IconSquareRoundedX } from "@tabler/icons-react";
import { SlidersVertical, X } from "lucide-react";

export default function FilterBar() {
    const search = useIssueFilterStore((s) => s.search);
    const setSearch = useIssueFilterStore((s) => s.setSearch);
    const toggleAdvanced = useIssueFilterStore((s) => s.toggleAdvanced);
    const reset = useIssueFilterStore((s) => s.reset);

    const statusIds = useIssueFilterStore((s) => s.statusIds);
    const createdByIds = useIssueFilterStore((s) => s.createdByIds);
    const fromDate = useIssueFilterStore((s) => s.fromDate);
    const toDate = useIssueFilterStore((s) => s.toDate);

    /* ✅ reactive boolean */
    const hasActiveFilters =
        !!search ||
        statusIds.length > 0 ||
        createdByIds.length > 0 ||
        !!fromDate ||
        !!toDate;

    console.log("FilterBar state →", {
        search,
        statusIds,
        createdByIds,
        fromDate,
        toDate,
        hasActiveFilters,
    });

    return (
        <div className="rounded-xl border bg-card shadow-sm px-4 py-3 grid grid-cols-12 gap-3 flex-wrap mr-2 h-fit align-middle">
            {search ? (
                <span className="flex justify-between gap-1 col-span-11 justify-items-center self-center">
                    <span className="gap-1 px-3 py-1 text-sm col-span-11 bg-accent rounded-lg">
                        <span className="col-span-11">{search}</span>
                    </span>
                    <button onClick={() => setSearch("")} className="">
                        <X className="size-5 opacity-60 hover:opacity-100 cursor-pointer" />
                    </button>
                </span>
            ) : (
                <div className="col-span-11"></div>
            )}

            <div className="justify-items-center self-center flex gap-2 items-center">
                <SlidersVertical
                    className="cursor-pointer"
                    onClick={toggleAdvanced}
                />
                {hasActiveFilters && (
                    <IconSquareRoundedX
                        onClick={reset}
                        className="text-red-400 size-7 cursor-pointer hover:scale-110 transition"
                    />
                )}
            </div>
        </div>
    );
}
