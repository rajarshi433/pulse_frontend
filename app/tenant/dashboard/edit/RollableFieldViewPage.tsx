"use client";

import { Button } from "@/components/ui/button";
import { IconPlus, IconTrash } from "@tabler/icons-react";

type Props = {
    values: any[];
    editable: boolean;
    onChange?: (vals: any[]) => void;
    renderInput: (value: any, onChange: (v: any) => void) => React.ReactNode;
};

export function RollableFieldViewPage({
    values = [],
    editable,
    renderInput,
    onChange,
}: Props) {
    /* =============================== */
    /* helpers                         */
    /* =============================== */

    const update = (i: number, val: any) => {
        const next = [...values];
        next[i] = val;
        onChange?.(next);
    };

    const addAnother = () => {
        onChange?.([...values, ""]);
    };

    const remove = (i: number) => {
        const next = values.filter((_, idx) => idx !== i);
        onChange?.(next.length ? next : [""]); // keep 1 row minimum
    };

    /* =============================== */
    /* render                          */
    /* =============================== */

    return (
        <div className="space-y-3">
            {values.map((v, i) => (
                <div key={i} className="relative">
                    {/* input */}
                    <div className="flex-1">
                        {renderInput(v, (val) => update(i, val))}
                    </div>

                    {/* delete */}
                    {editable && values.length > 1 && (
                        <button
                            type="button"
                            // className="mt-1 shrink-0 text-destructive hover:text-destructive"
                            className="absolute -right-1 -top-2 text-destructive"
                            onClick={() => remove(i)}
                        >
                            <IconTrash className="size-4" />
                        </button>
                    )}
                </div>
            ))}

            {/* add */}
            {editable && (
                <Button
                    variant="destructive"
                    size="sm"
                    onClick={addAnother}
                    className="w-fit gap-2"
                >
                    <IconPlus className="size-4" />
                    Add another
                </Button>
            )}
        </div>
    );
}
