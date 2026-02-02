"use client"

export function extractProeprtyValue(row: any) {
    if (row.numberValue !== null && row.numberValue !== undefined)
        return row.numberValue;

    if (row.clobValue) return row.clobValue;
    if (row.textValue) return row.textValue;
    if (row.alphaCode) return row.alphaCode;

    return "";
}
