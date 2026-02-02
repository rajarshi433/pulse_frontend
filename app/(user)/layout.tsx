"use client";

import { ReactNode } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/api/query-client";
import Navbar from "@/components/Navbar";

const navigationData = [
    {
        title: "Home",
        href: "#",
    },
    {
        title: "Products",
        href: "#",
    },
    {
        title: "About Us",
        href: "#",
    },
    {
        title: "Contacts",
        href: "#",
    },
];

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <QueryClientProvider client={queryClient}>
                <Navbar navigationData={navigationData} />
                <main className="pt-16">{children}</main>
            </QueryClientProvider>
        </ThemeProvider>
    );
}
