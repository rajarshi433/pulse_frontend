"use client"
import TenantInfoPage from "./TenantInfoPage";

export default function Page() {
    return (
        <>
            <TenantInfoPage
                tenant={{
                    name: "Pulse Workspace",
                    code: "pulse-001",
                    joinCode: "JOIN2026",
                    createdAt: "Jan 22, 2026",
                    createdBy: "Rajarshi Manna",
                    isActive: true,
                    totalUsers: 128,
                }}
            />
        </>
    );
}
