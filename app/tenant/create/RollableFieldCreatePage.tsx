"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { IconPlus, IconTrash } from "@tabler/icons-react";

type Props = {
    children: (index: number) => React.ReactNode;
};

export function RollableFieldCreatePage({ children }: Props) {
    const [items, setItems] = useState([0]);

    const add = () => setItems((p) => [...p, Date.now()]);
    const remove = (id: number) => setItems((p) => p.filter((i) => i !== id));

    return (
        <div className="space-y-3">
            {items.map((id, index) => (
                <div key={id} className="relative">
                    {children(index)}

                    {items.length > 1 && (
                        <button
                        type="button"
                            onClick={() => remove(id)}
                            className="absolute -right-1 -top-2 text-destructive"
                        >
                            <IconTrash className="size-4" />
                        </button>
                    )}
                </div>
            ))}

            <Button
                variant="destructive"
                size="sm"
                onClick={add}
                className="w-fit"
            >
                <IconPlus className="size-4 mr-1" />
                Add another
            </Button>
        </div>
    );
}
