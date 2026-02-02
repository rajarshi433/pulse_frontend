"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

import { ShieldCheck, UserCog } from "lucide-react";

/* ====================================================== */

type Role = {
    id: number;
    name: string;
    description?: string;
};

type User = {
    id: string;
    name: string;
    email: string;
    isActive: boolean;
    roles: Role[]; // ✅ IMPORTANT (objects not strings)
};

type Props = {
    open: boolean;
    onOpenChange: (v: boolean) => void;
    user?: User | null;
    roles?: Role[]; // all available roles
    onSave?: (payload: {
        id: string;
        isActive: boolean;
        roles: Role[];
    }) => void;
};

/* ====================================================== */

export default function UserEditDialog({
    open,
    onOpenChange,
    user,
    roles = [],
    onSave,
}: Props) {
    const [active, setActive] = useState(true);

    // store role IDs
    const [selected, setSelected] = useState<number[]>([]);

    /* ======================================================
     INIT STATE WHEN DIALOG OPENS
     ====================================================== */

    useEffect(() => {
        if (!open || !user) return;

        setActive(user.isActive);

        // ✅ highlight existing roles
        setSelected(user.roles.map((r) => r.id));
    }, [open, user]);

    /* ======================================================
     TOGGLE ROLE
     ====================================================== */

    const toggleRole = (id: number) => {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        );
    };

    /* ======================================================
     SAVE
     ====================================================== */

    const handleSave = () => {
        if (!user) return;

        const updatedRoles = roles.filter((r) => selected.includes(r.id));

        onSave?.({
            id: user.id,
            isActive: active,
            roles: updatedRoles,
        });

        onOpenChange(false);
    };

    /* ======================================================
     UI
     ====================================================== */

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                {/* ================= HEADER ================= */}
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <UserCog className="size-5" />
                        Edit User
                        {user && (
                            <Badge variant="secondary" className="ml-2">
                                {user.name}
                            </Badge>
                        )}
                    </DialogTitle>
                </DialogHeader>

                {/* ================= BODY ================= */}
                <div className="space-y-6 py-4">
                    {/* ---------- ACTIVE TOGGLE ---------- */}
                    <div className="flex items-center justify-between rounded-lg border bg-muted/30 px-4 py-3">
                        <div>
                            <p className="font-medium">Account Status</p>
                            <p className="text-xs text-muted-foreground">
                                Enable or disable this user
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Badge
                                variant={active ? "secondary" : "destructive"}
                            >
                                {active ? "Active" : "Inactive"}
                            </Badge>

                            <Switch
                                checked={active}
                                onCheckedChange={setActive}
                            />
                        </div>
                    </div>

                    {/* ---------- ROLES GRID ---------- */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <ShieldCheck className="size-4" />
                            <span className="text-sm font-medium">Roles</span>
                        </div>

                        {/* ✅ SHOW ALL ROLES ALWAYS */}
                        <div className="flex flex-wrap gap-4 py-4">
                            {roles.map((role, i) => {
                                const isSelected = selected.includes(role.id);

                                return (
                                    <motion.button
                                        key={role.id}
                                        type="button"
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.03 }}
                                        onClick={() => toggleRole(role.id)}
                                        className={`
                      relative p-2 rounded-lg border border-accent/20 text-left
                  transition-all
                  hover:shadow-md hover:-translate-y-0.5 hover:bg-primary/10
                  h-fit flex items-center min-w-fit cursor-pointer
                      ${
                          isSelected
                              ? "border-primary bg-primary/10 ring-[.1px] ring-primary gap-2"
                              : "border-muted"
                      }
                    `}
                                    >
                                        <div className="font-medium col-span-11">
                                            {role.name.toUpperCase()}
                                        </div>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ================= FOOTER ================= */}
                <DialogFooter>
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={() => onOpenChange(false)}
                    >
                        Cancel
                    </Button>

                    <Button size="lg" onClick={handleSave}>
                        Save Changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
