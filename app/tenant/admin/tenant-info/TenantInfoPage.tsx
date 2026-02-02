"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Building2,
    Hash,
    KeyRound,
    Calendar,
    User,
    Users,
    Pencil,
    Copy,
    Check,
    Trash2,
    Sparkles,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

/* ===================================================== */

type Tenant = {
    name: string;
    code: string;
    joinCode: string;
    createdAt: string;
    createdBy: string;
    isActive: boolean;
    totalUsers: number;
};

/* ===================================================== */

export default function TenantInfoPage() {
    /* ---------------- MOCK DATA ---------------- */

    const [tenant, setTenant] = useState<Tenant>({
        name: "Acme Corporation",
        code: "ACME-2024",
        joinCode: "JOIN-XYP-2M4N",
        createdAt: "Jan 15, 2024, 09:30 AM",
        createdBy: "Sarah Johnson (sarah.johnson@acme.com)",
        isActive: true,
        totalUsers: 47,
    });

    const [edit, setEdit] = useState(false);
    const [copied, setCopied] = useState<string | null>(null);

    const update = (k: keyof Tenant, v: any) =>
        setTenant((p) => ({ ...p, [k]: v }));

    const copy = (text: string, key: string) => {
        navigator.clipboard.writeText(text);
        setCopied(key);
        setTimeout(() => setCopied(null), 1200);
    };

    /* ===================================================== */

    return (
        <div className="min-h-screen bg-gradient-to-b from-muted/40 to-background">
            <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
                {/* ================================================= */}
                {/* HERO HEADER */}
                {/* ================================================= */}

                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between"
                >
                    <div className="flex items-center gap-4">
                        <Button size="icon" variant="ghost">
                            <ArrowLeft className="size-4" />
                        </Button>

                        <div>
                            <h1 className="text-3xl font-semibold tracking-tight flex items-center gap-2">
                                <Sparkles className="size-5 text-primary" />
                                Tenant Settings
                            </h1>

                            <p className="text-muted-foreground text-sm">
                                Manage your organization configuration
                            </p>
                        </div>
                    </div>

                    <Button
                        onClick={() => setEdit(!edit)}
                        className="rounded-xl shadow-sm gap-2"
                    >
                        <Pencil className="size-4" />
                        {edit ? "Save Changes" : "Edit"}
                    </Button>
                </motion.div>

                {/* ================================================= */}
                {/* GRID */}
                {/* ================================================= */}

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* ================================================= */}
                    {/* MAIN DETAILS CARD */}
                    {/* ================================================= */}

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-2"
                    >
                        <Card className="rounded-2xl border-0 shadow-lg backdrop-blur bg-card/80">
                            <CardContent className="p-8 space-y-6">
                                {/* Title row */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="font-semibold text-lg">
                                            Organization Details
                                        </h2>
                                        <p className="text-sm text-muted-foreground">
                                            Basic tenant information
                                        </p>
                                    </div>

                                    {edit ? (
                                        <Select
                                            value={
                                                tenant.isActive
                                                    ? "active"
                                                    : "inactive"
                                            }
                                            onValueChange={(v) =>
                                                update(
                                                    "isActive",
                                                    v === "active",
                                                )
                                            }
                                        >
                                            <SelectTrigger className="w-32 h-9 rounded-full">
                                                <SelectValue />
                                            </SelectTrigger>

                                            <SelectContent>
                                                <SelectItem value="active">
                                                    Active
                                                </SelectItem>
                                                <SelectItem value="inactive">
                                                    Inactive
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    ) : (
                                        <Badge
                                            className="gap-2 rounded-full px-3"
                                            variant={
                                                tenant.isActive
                                                    ? "secondary"
                                                    : "destructive"
                                            }
                                        >
                                            <span className="size-2 rounded-full bg-current" />
                                            {tenant.isActive
                                                ? "Active"
                                                : "Inactive"}
                                        </Badge>
                                    )}
                                </div>

                                <Separator />

                                <InfoRow
                                    icon={<Building2 />}
                                    label="Tenant Name"
                                    value={tenant.name}
                                    editable={edit}
                                    onChange={(v) => update("name", v)}
                                />

                                <InfoRow
                                    icon={<Hash />}
                                    label="Tenant Code"
                                    value={tenant.code}
                                    editable={edit}
                                    copyable
                                    copied={copied === "code"}
                                    onChange={(v) => update("code", v)}
                                    onCopy={() => copy(tenant.code, "code")}
                                />

                                <InfoRow
                                    icon={<KeyRound />}
                                    label="Join Code"
                                    value={tenant.joinCode}
                                    editable={edit}
                                    copyable
                                    copied={copied === "join"}
                                    onChange={(v) => update("joinCode", v)}
                                    onCopy={() => copy(tenant.joinCode, "join")}
                                />

                                <Separator />

                                <InfoRow
                                    icon={<Calendar />}
                                    label="Created At"
                                    value={tenant.createdAt}
                                />
                                <InfoRow
                                    icon={<User />}
                                    label="Created By"
                                    value={tenant.createdBy}
                                />
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* ================================================= */}
                    {/* SIDEBAR */}
                    {/* ================================================= */}

                    <div className="space-y-6 lg:sticky top-6 h-fit">
                        {/* Stats */}
                        <StatCard
                            icon={<Users />}
                            label="Total Users"
                            value={tenant.totalUsers}
                        />

                        {/* Quick actions */}
                        <Card className="rounded-2xl shadow-md">
                            <CardContent className="p-6 space-y-3">
                                <p className="font-medium text-sm">
                                    Quick Actions
                                </p>

                                <Button
                                    variant="outline"
                                    className="w-full justify-start"
                                >
                                    Manage Join Requests
                                </Button>

                                <Button
                                    variant="outline"
                                    className="w-full justify-start"
                                    onClick={() =>
                                        copy(tenant.joinCode, "quick")
                                    }
                                >
                                    Copy Join Code
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Danger zone */}
                        <Card className="rounded-2xl border-destructive/40 bg-destructive/5 shadow-sm">
                            <CardContent className="p-6 space-y-4">
                                <p className="text-sm font-medium text-destructive">
                                    Danger Zone
                                </p>

                                <Button
                                    variant="destructive"
                                    className="w-full gap-2"
                                >
                                    <Trash2 className="size-4" />
                                    Delete Tenant
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ===================================================== */
/* SUB COMPONENTS */
/* ===================================================== */

function InfoRow({
    icon,
    label,
    value,
    editable,
    onChange,
    copyable,
    copied,
    onCopy,
}: any) {
    return (
        <div className="flex items-center justify-between group">
            <div className="flex items-center gap-3 text-muted-foreground">
                <div className="p-2 rounded-lg bg-muted group-hover:bg-muted/70 transition">
                    {React.cloneElement(icon, { className: "size-4" })}
                </div>

                <span className="text-sm">{label}</span>
            </div>

            <div className="flex items-center gap-2">
                {editable && onChange ? (
                    <Input
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        className="w-56 h-9 rounded-lg"
                    />
                ) : (
                    <span className="font-medium text-sm">{value}</span>
                )}

                {copyable && (
                    <Button size="icon" variant="ghost" onClick={onCopy}>
                        {copied ? (
                            <Check className="size-4 text-green-500" />
                        ) : (
                            <Copy className="size-4" />
                        )}
                    </Button>
                )}
            </div>
        </div>
    );
}

function StatCard({ icon, label, value }: any) {
    return (
        <Card className="rounded-2xl shadow-lg border-0 bg-card/80 backdrop-blur">
            <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    {icon}
                </div>

                <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-2xl font-semibold tracking-tight">
                        {value}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
