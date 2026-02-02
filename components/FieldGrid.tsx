"use client";

export function FieldGrid({ children }: { children: React.ReactNode }) {
    return (
        <div
            className="
        grid gap-6
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-12
      "
        >
            {children}
        </div>
    );
}
