"use client";

import * as React from "react";
import {
    IconBrandReactNative,
    IconCamera,
    IconChartBar,
    IconDatabase,
    IconDeviceGamepad,
    IconDeviceGamepad3,
    IconFileAi,
    IconFileDescription,
    IconFileWord,
    IconFlask,
    IconHelp,
    IconInnerShadowTop,
    IconLayoutDashboard,
    IconListCheck,
    IconReport,
    IconSearch,
    IconSettings,
    IconUsers,
} from "@tabler/icons-react";

import { NavMain } from "@/components/NavMain";
import { NavSecondary } from "@/components/NavSecondary";
import { NavUser } from "@/components/NavUser";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { NavWorkspaces } from "./NavWorkspaces";
import { MonitorCog } from "lucide-react";
import { usePathname } from "next/navigation";

const data = {
    user: {
        name: "shadcn",
        email: "m@example.com",
        avatar: "/avatars/shadcn.jpg",
    },
    navMain: [
        {
            title: "Dashboard",
            url: "/tenant/dashboard",
            icon: IconLayoutDashboard,
        },
        {
            title: "My Workitems",
            url: "/tenant/my-workitems",
            icon: IconListCheck,
        },
        {
            title: "Raised By Me",
            url: "/tenant/raised-by-me",
            icon: IconFlask,
        },
        {
            title: "Analytics",
            url: "/tenant/analytics",
            icon: IconChartBar,
        },
        {
            title: "Team",
            url: "/tenant/team",
            icon: IconUsers,
        },
        {
            title: "Admin Panel",
            url: "/tenant/admin",
            icon: IconDeviceGamepad3,
        },
    ],
    navClouds: [
        {
            title: "Capture",
            icon: IconCamera,
            isActive: true,
            url: "#",
            items: [
                {
                    title: "Active Proposals",
                    url: "#",
                },
                {
                    title: "Archived",
                    url: "#",
                },
            ],
        },
        {
            title: "Proposal",
            icon: IconFileDescription,
            url: "#",
            items: [
                {
                    title: "Active Proposals",
                    url: "#",
                },
                {
                    title: "Archived",
                    url: "#",
                },
            ],
        },
        {
            title: "Prompts",
            icon: IconFileAi,
            url: "#",
            items: [
                {
                    title: "Active Proposals",
                    url: "#",
                },
                {
                    title: "Archived",
                    url: "#",
                },
            ],
        },
    ],
    navSecondary: [
        {
            title: "Settings",
            url: "#",
            icon: IconSettings,
        },
        {
            title: "Get Help",
            url: "#",
            icon: IconHelp,
        },
        {
            title: "Search",
            url: "#",
            icon: IconSearch,
        },
    ],
    documents: [
        {
            name: "ALL",
            url: "/tenant/dashboard",
            icon: IconBrandReactNative,
        },
        {
            name: "NEDDELL",
            url: "/tenant/dashboard/git-name",
            icon: IconBrandReactNative,
        },
        {
            name: "NEDDELLIM",
            url: "/tenant/dashboard/git-name",
            icon: IconBrandReactNative,
        },
        {
            name: "NEDPLtwtwtwetwetwettetwtwtw",
            url: "/tenant/dashboard/git-name",
            icon: IconBrandReactNative,
        },
        {
            name: "NEDNAMIBIA",
            url: "/tenant/dashboard/git-name",
            icon: IconBrandReactNative,
        },
    ],
};

export function TenantSideBar({
    ...props
}: React.ComponentProps<typeof Sidebar>) {
    const pathname = usePathname();

    const isDashboardActive = pathname.startsWith("/tenant/dashboard");

    // mark navMain active manually
    const navMainWithActive = data.navMain.map((item) => ({
        ...item,
        isActive:
            item.title === "Dashboard"
                ? isDashboardActive
                : pathname.startsWith(item.url),
    }));

    // mark workspace active manually
    const workspaceWithActive = data.documents.map((item) => ({
        ...item,
        isActive: pathname === item.url,
    }));

    return (
        <Sidebar collapsible="icon" {...props} variant="floating">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            className="data-[slot=sidebar-menu-button]:!p-1.5"
                        >
                            <a href="#">
                                <IconInnerShadowTop className="!size-5" />
                                <span className="text-base font-semibold">
                                    Acme Inc.
                                </span>
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={navMainWithActive} />
                <NavWorkspaces items={workspaceWithActive} />
                <NavSecondary items={data.navSecondary} className="mt-auto" />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={data.user} />
            </SidebarFooter>
        </Sidebar>
    );
}
