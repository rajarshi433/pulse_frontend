"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import {
    IconSparkles,
    IconInfoCircle,
    IconTag,
    IconFileDescription,
    IconRestore,
} from "@tabler/icons-react";

import { mockParameters } from "@/mocks/mockParemeters";
import { SearchableSelect } from "@/components/ui/searchable-select";
import { FieldGrid } from "@/components/FieldGrid";
import { CircleCheck } from "lucide-react";
import dynamic from "next/dynamic";

const CodeEditor = dynamic(
    () => import("@/components/ui/code-editor").then((m) => m.CodeEditor),
    {
        ssr: false, // ⭐⭐ THIS FIXES HYDRATION
    },
);
import { DatePicker } from "@/components/DatePicker";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { RollableFieldViewPage } from "./RollableFieldViewPage";

/* ======================================================
   Types
====================================================== */

type Parameter = (typeof mockParameters)[number];

/* ======================================================
   Sort logic (groupNo + priority)
====================================================== */

function sortParameters(params?: Parameter[]) {
    if (!params?.length) return [];

    const grouped = Object.values(
        params.reduce<Record<number, Parameter[]>>((acc, p) => {
            acc[p.groupNo] ??= [];
            acc[p.groupNo].push(p);
            return acc;
        }, {}),
    );

    return grouped
        .sort((a, b) => a[0].groupPriority - b[0].groupPriority)
        .map((g) =>
            g.sort((a, b) => a.proupPropertyPriority - b.proupPropertyPriority),
        );
}

/* ======================================================
   STEP CARD (⭐ key component)
====================================================== */

function StepCard({
    icon: Icon,
    title,
    subtitle,
    step,
    children,
}: {
    icon: any;
    title: string;
    subtitle: string;
    step: string;
    children: React.ReactNode;
}) {
    return (
        <Card className="rounded-2xl border bg-card shadow-sm overflow-hidden">
            {/* Header (grey strip like screenshot) */}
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

            {/* Body */}
            <CardContent className="p-6">{children}</CardContent>
        </Card>
    );
}

/* ======================================================
   Field Renderer (clean SaaS look)
====================================================== */

function FieldRenderer({
    param,
    value,
    onChange,
}: {
    param: Parameter;
    value?: never;
    onChange?: (v: any) => void;
}) {
    const spanClass = (() => {
        switch (param.fieldType) {
            case "textarea":
            case "code":
                return "col-span-full"; // full row

            case "dropdown":
                return "xl:col-span-6"; // 50%

            case "text":
                return "xl:col-span-5"; // slightly wider

            case "number":
                return "xl:col-span-4"; // medium

            case "date":
                return "xl:col-span-3"; // compact

            default:
                return "xl:col-span-4";
        }
    })();

    const label = (
        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {param.parameterName}
            {param.isRequired && (
                <span className="text-destructive ml-1">*</span>
            )}
        </Label>
    );

    const isWide = param.fieldType === "textarea" || param.fieldType === "code";

    const wrap = `flex flex-col gap-2 ${isWide ? "col-span-full" : ""}`;

    const renderInput = (index = 0) => {
        /* ======================================================
       ✅ For rollable fields → store array
       otherwise → single value
    ====================================================== */
        const currentValue = param.isRollable ? value?.[index] : value;

        const setVal = (v: any) => {
            if (!onChange) return;

            if (param.isRollable) {
                const arr = [...(value || [])];
                arr[index] = v;
                onChange(arr);
            } else {
                onChange(v);
            }
        };

        switch (param.fieldType) {
            /* ================= TEXT ================= */
            case "text":
                return (
                    <Input
                        value={currentValue ?? ""}
                        onChange={(e) => setVal(e.target.value)}
                        className="w-full h-11"
                    />
                );

            /* ================= TEXTAREA ================= */
            case "textarea":
                return (
                    <Textarea
                        rows={4}
                        value={currentValue ?? ""}
                        onChange={(e) => setVal(e.target.value)}
                        className="w-full"
                    />
                );

            /* ================= DROPDOWN (FIXED) ================= */
            case "dropdown":
                return (
                    <SearchableSelect
                        className="w-full h-11"
                        value={currentValue} // ✅ REQUIRED
                        options={
                            param.parameterValues?.map((v) => ({
                                label: v.parameterValue,
                                value: String(v.id),
                            })) ?? []
                        }
                        onChange={setVal} // ✅ REQUIRED
                    />
                );

            /* ================= CODE (FIXED) ================= */
            case "code":
                return (
                    <CodeEditor
                        language="javascript"
                        className="w-full min-h-[180px]"
                        value={currentValue ?? ""} // ✅ REQUIRED
                        onChange={setVal} // ✅ REQUIRED
                    />
                );

            /* ================= CHECKBOX ================= */
            case "checkbox":
                return (
                    <div className="flex flex-wrap gap-4">
                        {param.parameterValues?.map((v) => {
                            const checked = (currentValue || []).includes(v.id);

                            return (
                                <div
                                    key={v.id}
                                    className="flex items-center gap-2"
                                >
                                    <Checkbox
                                        checked={checked}
                                        onCheckedChange={(c) => {
                                            const arr = [
                                                ...(currentValue || []),
                                            ];
                                            if (c) arr.push(v.id);
                                            else
                                                arr.splice(
                                                    arr.indexOf(v.id),
                                                    1,
                                                );
                                            setVal(arr);
                                        }}
                                    />
                                    <span>{v.parameterValue}</span>
                                </div>
                            );
                        })}
                    </div>
                );

            /* ================= DATE (FIXED) ================= */
            case "date":
                return (
                    <DatePicker
                        value={currentValue}
                        onChange={setVal}
                        className="h-11"
                    />
                );

            /* ================= RADIO (FIXED) ================= */
            case "radio":
                return (
                    <RadioGroup
                        value={String(currentValue ?? "")}
                        onValueChange={setVal}
                        className="flex flex-wrap gap-4"
                    >
                        {param.parameterValues?.map((v) => (
                            <div key={v.id} className="flex items-center gap-2">
                                <RadioGroupItem
                                    value={String(v.id)}
                                    id={`${param.id}-${v.id}`}
                                />
                                <Label htmlFor={`${param.id}-${v.id}`}>
                                    {v.parameterValue}
                                </Label>
                            </div>
                        ))}
                    </RadioGroup>
                );

            /* ================= NUMBER (FIXED) ================= */
            case "number":
                return (
                    <Input
                        type="number"
                        value={currentValue ?? ""}
                        onChange={(e) => setVal(Number(e.target.value))}
                        className="w-full h-11"
                    />
                );

            default:
                return null;
        }
    };

    return (
        <div className={`${wrap} ${spanClass}`}>
            {label}

            {param.isRollable ? (
                <RollableFieldViewPage>{(i) => renderInput(i)}</RollableFieldViewPage>
            ) : (
                renderInput()
            )}
        </div>
    );
}

/* ======================================================
   PAGE
====================================================== */

export default function CreateIssuePage() {
    const groups = useMemo(() => sortParameters(mockParameters), []);

    /* ======================================================
       ✅ GLOBAL FORM STATE (single source of truth)
       key = parameter.id
       value = input value or array (rollable)
    ====================================================== */
    const [formData, setFormData] = useState<Record<string, any>>({});

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        console.log(formData);
    };

    return (
        <div className="flex flex-1 flex-col">
            {/* page padding like dashboard */}
            <div className="px-8 py-8 space-y-8">
                {/* Top banner (Getting Started) */}
                <div
                    className="
          rounded-2xl
          border
          bg-card
          shadow-sm
          px-6
          py-4
          flex
          items-center
          gap-4
        "
                >
                    <div className="bg-orange-500/10 p-2 rounded-lg">
                        <IconSparkles className="size-5 text-orange-500" />
                    </div>

                    <div>
                        <div className="font-semibold">Getting Started</div>
                        <div className="text-sm text-muted-foreground">
                            Complete the form below to create a new issue.
                            Fields marked with * are required.
                        </div>
                    </div>
                </div>
                <form onSubmit={handleSubmit}>
                    {/* Dynamic Step Sections */}
                    <div className="space-y-8">
                        {groups.map((group, index) => (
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
                                subtitle="Enter the details"
                                step={`Step ${index + 1} of ${groups.length}`}
                            >
                                <FieldGrid>
                                    {group.map((p) => (
                                        <FieldRenderer
                                            key={p.id}
                                            param={p}
                                            value={formData[p.id]} // ✅ bind value
                                            onChange={(val) =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    [p.id]: val, // ✅ store by id (safer than name)
                                                }))
                                            }
                                        />
                                    ))}
                                </FieldGrid>
                            </StepCard>
                        ))}
                    </div>

                    {/* Footer buttons */}
                    <div className="flex justify-end gap-3 mt-4">
                        <Button
                            className="p-4 h-10 text-lg font-normal"
                            variant="destructive"
                        >
                            Cancel
                        </Button>
                        <Button
                            className="p-4 h-10 text-lg font-normal"
                            variant="secondary"
                            type="reset"
                        >
                            Reset <IconRestore className="size-5"/>
                        </Button>
                        <Button
                            className="p-4 h-10 text-lg font-normal"
                            type="submit"
                        >
                            Create <CircleCheck className="size-5" />
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
