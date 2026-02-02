"use client";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuAction,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "@/components/ui/sidebar";
import { Icon, IconDots } from "@tabler/icons-react";
import { Folder, Share, Trash } from "lucide-react";
import Link from "next/link";

type NavItem = {
    name: string;
    url: string;
    icon: Icon;
    isActive?: boolean; // ⭐ add this
};

export function NavWorkspaces({ items }: { items: NavItem[] }) {
    const { isMobile } = useSidebar();

    return (
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel className="text-destructive text-[12px] -tracking-tighter">WORKSPACES</SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => (
                    <SidebarMenuItem key={item.name}>
                        <SidebarMenuButton asChild isActive={item.isActive}>
                            <Link href={item.url}>
                                <item.icon />
                                <span className="font-bold">{item.name}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    );
}
