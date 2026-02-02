"use client"

import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";

export function DatePicker({
    value,
    onChange,
    className,
    disabled,
}: {
    value?: Date;
    onChange?: (date?: Date) => void;
    className?: string;
    disabled?: boolean;
}) {
    const isValid = value && !isNaN(value.getTime());

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    disabled={disabled}
                    variant="outline"
                    className={`w-full justify-start text-left font-normal h-11 ${className}`}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />

                    {isValid ? format(value!, "PPP") : "Pick a date"}
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="single"
                    selected={isValid ? value : undefined}
                    onSelect={onChange}
                />
            </PopoverContent>
        </Popover>
    );
}
