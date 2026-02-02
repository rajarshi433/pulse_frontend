"use client";

import { useIssueFilterStore } from "@/stores/issueFilterStore";
import { ChartPie, SlidersVertical, User } from "lucide-react";

import { MapMultiCombobox } from "./ComboboxMultiple";
import { DatePicker } from "./DatePickerFilter";

import { Field, FieldLabel } from "@/components/ui/field";
import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";

export function AdvancedFilters() {
    const { statusIds, createdByIds, setStatusIds, setCreatedByIds } =
        useIssueFilterStore();

    /* ---------------- data ---------------- */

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

    /* ---------------- UI ---------------- */

    return (
        <div
            className="rounded-xl border bg-card shadow-sm
      px-4 py-3 flex flex-wrap gap-6 mr-2 justify-between"
        >
            {/* Status */}
            <Field className="w-56">
                <FieldLabel>
                    STATUS <ChartPie className="size-4" />
                </FieldLabel>
                <MapMultiCombobox
                    map={statusMap}
                    value={statusIds}
                    onChange={setStatusIds}
                />
            </Field>

            {/* Created By */}
            <Field className="w-56">
                <FieldLabel>
                    Created By <User className="size-4" />
                </FieldLabel>
                <MapMultiCombobox
                    map={userMap}
                    value={createdByIds}
                    onChange={setCreatedByIds}
                />
            </Field>

            {/* From Date */}
            <Field className="w-44">
                <FieldLabel>
                    From <IconPlayerPlay className="size-4" />
                </FieldLabel>
                <DatePicker dateType="from" />
            </Field>

            {/* To Date */}
            <Field className="w-44">
                <FieldLabel>
                    To <IconPlayerPause className="size-4" />
                </FieldLabel>
                <DatePicker dateType="to" />
            </Field>
        </div>
    );
}
