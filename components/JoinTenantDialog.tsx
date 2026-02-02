"use client";

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger,
    DialogFooter,
    DialogOverlay,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PlusCircleIcon, PlusIcon, UserPlus } from "lucide-react";

export function JoinTenantDialog() {
    const [joinCode, setJoinCode] = useState("");

    const handleSubmit = () => {
        if (!joinCode.trim()) return;

        console.log("Join Code:", joinCode);

        // 👉 call your API here
        // await joinTenant(joinCode)
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button size={"lg"} className="font-bold cursor-pointer"> <PlusCircleIcon/> Join Tenant</Button>
            </DialogTrigger>

            <DialogOverlay className="bg-black/80 backdrop-blur-sm" />

            <DialogContent className="max-w-xs rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold flex gap-2">
                        Join Tenant
                        <UserPlus className="text-red-500"/>
                    </DialogTitle>
                    <DialogDescription>
                        Enter the tenant join code shared with you.
                    </DialogDescription>
                </DialogHeader>

                {/* form */}
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label>Join Code</Label>
                        <Input
                            placeholder="e.g. TENANT-ABC123"
                            value={joinCode}
                            onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                            className="rounded-md"
                        />
                    </div>
                </div>

                <DialogFooter className="bg-accent-background">
                    <Button
                    size={"lg"}
                        onClick={handleSubmit}
                        className="w-fit rounded-xl cursor-pointer"
                    >
                        Submit
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
