"use client";

import * as React from "react";

import {
    Combobox,
    ComboboxChips,
    ComboboxValue,
    ComboboxChip,
    ComboboxChipsInput,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxItem,
    ComboboxList,
    useComboboxAnchor,
} from "@/components/ui/combobox";
import { useIssueFilterStore } from "@/stores/issueFilterStore";

type Props = {
    label?: string;

    /* id -> label */
    map: Map<number, string>;

    /* zustand value */
    value: number[];

    /* zustand setter */
    onChange: (ids: number[]) => void;

    placeholder?: string;
};

export function MapMultiCombobox({
    map,
    value,
    onChange,
    placeholder = "Select...",
}: Props) {

    const anchor = useComboboxAnchor();

    /* 🔥 only ids passed to combobox */
    const items = React.useMemo(() => Array.from(map.keys()), [map]);

    return (
        <Combobox
            multiple
            items={items}
            value={value}
            onValueChange={(ids) => {
                console.log("Selected ids →", ids); // debug
                onChange(ids);
                return null;
            }}
            autoHighlight
        >
            {/* Selected chips */}
            <ComboboxChips ref={anchor} className="w-full min-h-8">
                <ComboboxValue>
                    {(values) => (
                        <>
                            {values.map((id) => (
                                <ComboboxChip key={id} showRemove>
                                    {map.get(id)}
                                </ComboboxChip>
                            ))}
                            <ComboboxChipsInput placeholder={placeholder}/>
                        </>
                    )}
                </ComboboxValue>
            </ComboboxChips>

            {/* Dropdown */}
            <ComboboxContent anchor={anchor} className={""}>
                <ComboboxEmpty>No results.</ComboboxEmpty>
                <ComboboxList>
                    {(id) => (
                        <ComboboxItem key={id} value={id}>
                            {map.get(id)}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    );
}
