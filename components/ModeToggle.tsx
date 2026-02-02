"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ModeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    // Prevent hydration mismatch (required for next-themes)
    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const isDark = theme === "dark";

    const toggleTheme = () => {
        setTheme(isDark ? "light" : "dark");
    };

    return (
        <Button
            variant="ghost"
            size="lg"
            onClick={toggleTheme}
            className="relative cursor-pointer hover:bg-muted-none dark:hover:bg-muted-none m-0 p-0"
            aria-label="Toggle theme"
        >
            {/* Light icon */}
            <Sun className="rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 size-6" />

            {/* Dark icon */}
            <Moon className="absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 size-6"/>
        </Button>
    );
}
