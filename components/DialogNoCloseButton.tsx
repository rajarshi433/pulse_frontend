"use client";

import * as React from "react";
import {
    Dialog,
    DialogContent,
} from "@/components/ui/dialog";
import { OTPForm } from "./OTPForm";

export function DialogNoCloseButton() {
    const [open, setOpen] = React.useState(true); // 👈 open by default

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent showCloseButton={false}>
                <OTPForm />
            </DialogContent>
        </Dialog>
    );
}