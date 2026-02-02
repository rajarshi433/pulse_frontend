"use client"

import { extractProeprtyValue } from "./extractPropertyValue";

export function groupSubjectProperties(rows: any[]) {
    const map = new Map();

    rows.forEach((r) => {
        const id = r.parameter.id;

        if (!map.has(id)) {
            map.set(id, {
                parameter: r.parameter,
                values: [],
            });
        }

        map.get(id).values.push(extractProeprtyValue(r));
    });

    return Array.from(map.values());
}
