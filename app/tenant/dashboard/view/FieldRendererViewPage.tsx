"use client";

import { useEffect, useState } from "react";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SearchableSelect } from "@/components/ui/searchable-select";
import { DatePicker } from "@/components/DatePicker";
import { CodeEditor } from "@/components/ui/code-editor";

import { parse, format, isValid } from "date-fns";
import { RollableFieldViewPage } from "./RollableFieldViewPage";

type Parameter = any;

export default function FieldRendererViewPage({
    param,
    values = [""],
    editable,
    onChange,
}: {
    param: Parameter;
    values?: any[];
    editable: boolean;
    onChange?: (vals: any[]) => void;
}) {
    /* ===================================================== */
    /* ⭐ LOCAL STATE (smooth typing, no freeze)               */
    /* ===================================================== */

    const [localValues, setLocalValues] = useState<any[]>(values);
    const [valueMap, setValueMap] = useState<Record<number, string[]>>({});

    /* ⭐ only sync when values really change */
    useEffect(() => {
        setLocalValues(values ?? [""]);
    }, [JSON.stringify(values)]);

    const update = (i: number, val: any) => {
        const copy = [...localValues];
        copy[i] = val;

        setLocalValues(copy);
        onChange?.(copy);
    };

    /* ===================================================== */
    /* grid span rules                                       */
    /* ===================================================== */

    const spanClass = (() => {
        switch (param.fieldType) {
            case "textarea":
            case "code":
                return "col-span-full";

            case "dropdown":
                return "xl:col-span-6";

            case "text":
                return "xl:col-span-5";

            case "number":
                return "xl:col-span-4";

            case "date":
                return "xl:col-span-3";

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

    const updateParent = (paramId: number, newVals: string[]) => {
        setValueMap((prev) => ({
            ...prev,
            [paramId]: newVals,
        }));
    };

    /* ===================================================== */
    /* input renderer                                        */
    /* ===================================================== */

    const renderInput = (value: any, index: number) => {
        const disabled = !editable;

        switch (param.fieldType) {
            /* ---------- TEXT ---------- */
            case "text":
                return (
                    <Input
                        disabled={disabled}
                        className="h-11"
                        value={value ?? ""}
                        onChange={(e) => update(index, e.target.value)}
                    />
                );

            /* ---------- TEXTAREA ---------- */
            case "textarea":
                return (
                    <Textarea
                        disabled={disabled}
                        rows={4}
                        value={value ?? ""}
                        onChange={(e) => update(index, e.target.value)}
                    />
                );

            /* ---------- NUMBER ---------- */
            case "number":
                return (
                    <Input
                        type="number"
                        disabled={disabled}
                        className="h-11"
                        value={value ?? ""}
                        onChange={(e) => update(index, Number(e.target.value))}
                    />
                );

            /* ---------- DROPDOWN ---------- */
            case "dropdown":
                return (
                    <SearchableSelect
                        disabled={disabled}
                        value={value}
                        options={
                            param.parameterValues?.map((v: any) => ({
                                label: v.parameterValue,
                                value: String(v.id),
                            })) ?? []
                        }
                        onChange={(v) => update(index, v)}
                        className={disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""}
                    />
                );

            /* ---------- DATE ---------- */
            case "date": {
                let parsed: Date | undefined;

                if (value) {
                    const d = parse(value, "yyyy-MM-dd HH:mm:ss", new Date());
                    if (isValid(d)) parsed = d;
                }

                return (
                    <DatePicker
                        value={parsed}
                        disabled={disabled}
                        onChange={(d) =>
                            update(
                                index,
                                d ? format(d, "yyyy-MM-dd HH:mm:ss") : "",
                            )
                        }
                    />
                );
            }

            /* ---------- CODE ---------- */
            case "code":
                return (
                    <CodeEditor
                        value={value ?? ""}
                        readOnly={disabled}
                        onChange={(v) => update(index, v)}
                    />
                );

            default:
                return null;
        }
    };

    /* ===================================================== */
    /* RENDER                                                */
    /* ===================================================== */

    return (
        <div className={`flex flex-col gap-2 ${spanClass}`}>
            {label}

            {/* ===================================================== */}
            {/* ⭐ FIXED ROLLABLE LOGIC                                */}
            {/* ALWAYS use Rollable when isRollable                   */}
            {/* shows old rows + supports add when editable           */}
            {/* ===================================================== */}

            {param.isRollable ? (
                <RollableFieldViewPage
                    values={valueMap[param.id] ?? values}
                    onChange={(vals) => updateParent(param.id, vals)}
                    editable={editable}
                    renderInput={(value, onChange) => (
                        <Textarea
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            disabled={!editable}
                        />
                    )}
                />
            ) : (
                <div>{renderInput(localValues[0], 0)}</div>
            )}
        </div>
    );
}
