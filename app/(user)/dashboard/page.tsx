"use client";

import * as React from "react";
import { TenantCards } from "@/components/TenantCard";
import { JoinTenantDialog } from "@/components/JoinTenantDialog";

export default function Page() {
    return (
        <div className="bg-background min-h-svh w-full px-6 pt-24">
            {/* Top Center Button */}
            <div className="flex justify-center mb-10">
            <JoinTenantDialog/>
            </div>

            {/* FULL WIDTH GRID */}
            <div className="mx-auto w-full max-w-7xl">
                <TenantCards />
            </div>
        </div>
    );
}
