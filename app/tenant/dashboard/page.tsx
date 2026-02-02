"use client";
import { AdvancedFilters } from "@/components/AdvancedFilters";
import { DataTable } from "@/components/DataTable";
import FilterBar from "@/components/FilterBar";
import { useIssueFilterStore } from "@/stores/issueFilterStore";
// import data from "./data.json"
import { motion, AnimatePresence } from "framer-motion";

const data = [
    {
        issueId: "ISS-101",
        title: "Login button not working",
        status: "In-Progress",
        createdAt: "2026-01-20",
        createdBy: "Rajarshi",
        pendingWith: "Backend",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-1022468462989797987-8980",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done 375395 93475394 rejglerjg 24t234t2t",
        createdAt: "2026-01-18",
        createdBy: "Alex weuhf ewfhwof efwo ttetetetet",
        pendingWith: "eteteto 34tuo34ut34otu ihoi",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
    {
        issueId: "ISS-102",
        title: "Dark mode flicker Dark mode flicker Dark mode flicker Dark mode flickerDark mode flickerDark mode flickerDark mode flicker",
        status: "Done",
        createdAt: "2026-01-18",
        createdBy: "Alex",
        pendingWith: "-",
    },
];

const statusMap = new Map<number, string>([
    [1, "Open"],
    [2, "In Progress"],
    [3, "Blocked"],
    [4, "Done"],
]);

const userMap = new Map<number, string>([
    [101, "John"],
    [102, "Alice"],
    [103, "Mike"],
]);

export default function Page() {
    const isAdvancedOpen = useIssueFilterStore((s) => s.isAdvancedOpen);

    console.log("AdvancedFilters render → open =", isAdvancedOpen);

    return (
        <>
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <FilterBar />
                        {/* 🔥 ANIMATED SECTION */}
                        <AnimatePresence initial={false}>
                            {isAdvancedOpen && (
                                <motion.div
                                    key="advanced"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{
                                        duration: 0.50,
                                        ease: "linear",
                                    }}
                                    className="overflow-hidden"
                                >
                                    <AdvancedFilters />
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <DataTable data={data} />
                    </div>
                </div>
            </div>
        </>
    );
}
