"use client";

import { useMemo, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import {
    IconFileDescription,
    IconTag,
    IconInfoCircle,
    IconCircleCheck,
} from "@tabler/icons-react";

import FieldRendererViewPage from "./FieldRendererViewPage";
import { mockSubjectProperties } from "@/mocks/mockSubjectProperties";
import { FieldGrid } from "@/components/FieldGrid";
import IssueActivityTabs from "./IssueActivityTabs";
import AssignAction from "./AssignAction";

type AssignableType = "pool" | "individual";

const issue = {
  assignableType: "individual", // or "pool"
  assignableUsers: [
    { id: "u1", name: "Alex Rivera" },
    { id: "u2", name: "Sam Chen" },
    { id: "u3", name: "Jordan Smith" },
  ],
};

/* ======================================================
   Step Card (SAME as Create Page)
====================================================== */

function StepCard({ icon: Icon, title, subtitle, step, children }: any) {
    return (
        <Card className="rounded-2xl border bg-card shadow-sm overflow-hidden">
            {/* header strip */}
            <div className="bg-muted/70 px-6 py-4 flex items-center gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                    <Icon className="size-5 text-primary" />
                </div>

                <div className="flex flex-col">
                    <span className="font-semibold">{title}</span>
                    <span className="text-xs text-muted-foreground">
                        {subtitle}
                    </span>
                </div>

                <span className="ml-auto text-xs text-muted-foreground font-medium">
                    {step}
                </span>
            </div>

            <CardContent className="p-6">{children}</CardContent>
        </Card>
    );
}

/* ======================================================
   Helpers
====================================================== */

function getValue(p: any) {
    return p.alphaCode ?? p.textValue ?? p.clobValue ?? p.numberValue ?? "";
}

function groupByParameter(subjectProperties: any[]) {
    const map: Record<string, any[]> = {};

    subjectProperties.forEach((sp) => {
        const id = sp.parameter.id;
        map[id] ??= [];
        map[id].push(getValue(sp));
    });

    return map;
}

function sortParameters(subjectProperties: any[]) {
    const uniqueParams = Object.values(
        subjectProperties.reduce((acc: any, sp: any) => {
            acc[sp.parameter.id] = sp.parameter;
            return acc;
        }, {}),
    );

    const grouped = Object.values(
        uniqueParams.reduce((acc: any, p: any) => {
            acc[p.groupNo] ??= [];
            acc[p.groupNo].push(p);
            return acc;
        }, {}),
    );

    return grouped
        .sort((a: any, b: any) => a[0].groupPriority - b[0].groupPriority)
        .map((g: any) =>
            g.sort(
                (a: any, b: any) =>
                    a.proupPropertyPriority - b.proupPropertyPriority,
            ),
        );
}

/* ======================================================
   PAGE
====================================================== */

/* ===================================================== */
/* ⭐ GROUP MULTIPLE SUBJECT PROPERTIES PER PARAMETER     */
/* ===================================================== */

/* ===================================================== */
/* ⭐ ALWAYS GROUP ALL VALUES PER PARAMETER ID             */
/* ===================================================== */

function buildValueMap(properties: any[]) {
    const map: Record<string, any[]> = {};

    properties.forEach((p) => {
        const key = String(p.parameter.id); // ⭐ force string key

        const value =
            p.numberValue ?? p.alphaCode ?? p.textValue ?? p.clobValue ?? "";

        if (!map[key]) map[key] = [];

        map[key].push(value); // ⭐ ALWAYS PUSH (never overwrite)
    });

    return map;
}

export default function Page() {
    const subjectProperties = mockSubjectProperties;

    const [status] = useState("OPEN");

    const editableStatus = ["OPEN", "DRAFT"];

    const editableAllowed = false;

    const valueMap = buildValueMap(subjectProperties);

    const groups = useMemo(
        () => sortParameters(subjectProperties),
        [subjectProperties],
    );

    return (
        <div className="flex flex-1 flex-col">
            <div className="px-8 py-8 space-y-8">
                {/* ========= HEADER BANNER ========= */}

                <div className="rounded-2xl border bg-card shadow-sm px-6 py-4 flex items-center gap-4">
                    <IconCircleCheck className="size-5 text-green-500" />
                    <div>
                        <div className="font-semibold">View Issue</div>
                        <div className="text-sm text-muted-foreground">
                            Only editable fields can be modified.
                        </div>
                    </div>
                </div>

                {/* ========= SECTIONS ========= */}

                <div className="space-y-8">
                    {groups.map((group: any, index: number) => (
                        <StepCard
                            key={index}
                            icon={
                                index === 0
                                    ? IconFileDescription
                                    : index === 1
                                      ? IconTag
                                      : IconInfoCircle
                            }
                            title={
                                index === 0
                                    ? "Basic Information"
                                    : index === 1
                                      ? "Classification"
                                      : "Additional Details"
                            }
                            subtitle="Issue details"
                            step={`Step ${index + 1} of ${groups.length}`}
                        >
                            {/* ⭐ SAME GRID AS CREATE PAGE */}
                            <FieldGrid>
                                {group.map((param: any, i: number) => (
                                    <FieldRendererViewPage
                                        key={`${param.id}-${i}`} // ⭐ FIX
                                        param={param}
                                        values={
                                            valueMap[String(param.id)] ?? [""]
                                        }
                                        editable={
                                            editableAllowed && param.isEditable
                                        }
                                    />
                                ))}
                            </FieldGrid>
                        </StepCard>
                    ))}
                </div>

                {/* ========= FOOTER ========= */}

                <div className="flex justify-end gap-3">
                    <Button variant="outline">Back</Button>
                    {editableAllowed && <Button>Save Changes</Button>}
                    <AssignAction
  assignableType={issue.assignableType}
  users={issue.assignableUsers}
  onAssign={(userId) => {
    console.log("Assign to:", userId ?? "POOL");
  }}
/>
                </div>

                <IssueActivityTabs />
            </div>
        </div>
    );
}
