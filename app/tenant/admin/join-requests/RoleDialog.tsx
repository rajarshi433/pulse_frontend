"use client";

import { useState } from "react";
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

type Role = {
    id: number;
    name: string;
    description?: string;
};

type Props = {
    open: boolean;
    onOpenChange: (v: boolean) => void;
    users?: any[];
    roles?: Role[];
};

export default function RoleDialog({
    open,
    onOpenChange,
    users = [],
    roles = [],
}: Props) {
    const [selectedRoles, setSelectedRoles] = useState<number[]>([]);

    const toggle = (id: number) => {
        setSelectedRoles((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        );
    };

    const handleConfirm = () => {
        console.log("ACCEPT USERS →", users, "ROLES →", selectedRoles);

        onOpenChange(false);
        setSelectedRoles([]);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        Assign Roles
                        <Badge variant="secondary">{users.length} users</Badge>
                    </DialogTitle>
                </DialogHeader>

                {/* ================= ROLE GRID ================= */}
                <div className="flex flex-wrap gap-4 py-4">
                    {roles.map((role, i) => {
                        const active = selectedRoles.includes(role.id);

                        return (
                            <motion.button
                                key={role.id}
                                type="button"
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.03 }}
                                onClick={() => toggle(role.id)}
                                className={`
                  relative p-2 rounded-lg border border-accent/20 text-left
                  transition-all
                  hover:shadow-md hover:-translate-y-0.5 hover:bg-primary/10
                  h-fit flex items-center min-w-fit cursor-pointer
                  ${
                      active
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

                <DialogFooter>
                    <Button
                        variant="destructive"
                        onClick={() => onOpenChange(false)}
                        size={"lg"}
                    >
                        Cancel
                    </Button>

                    <Button
                        disabled={selectedRoles.length === 0}
                        onClick={handleConfirm}
                        size={"lg"}
                    >
                        Accept Users
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
