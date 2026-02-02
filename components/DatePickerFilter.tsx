"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useIssueFilterStore } from "@/stores/issueFilterStore";

type Props = {
    dateType: "from" | "to";
};

export function DatePicker({ dateType }: Props) {
    const [date, setDate] = React.useState<Date>();
    const [open, setOpen] = React.useState(false);
    const { fromDate, toDate, setFromDate, setToDate } = useIssueFilterStore();

    const value = dateType === "from" ? fromDate : toDate;

    const setValue = dateType === "from" ? setFromDate : setToDate;

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    data-empty={!date}
                    className="data-[empty=true]:text-muted-foreground w-53 justify-between text-left font-normal"
                >
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                    <CalendarIcon />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(date) => {
                        setDate(date);
                        setOpen(false);
                        setValue(date);
                    }}
                    defaultMonth={date}
                />
            </PopoverContent>
        </Popover>
    );
}
