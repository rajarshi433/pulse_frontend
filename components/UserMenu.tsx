"use client";

import React from "react";
import {
    BadgeCheckIcon,
    BellIcon,
    ChevronDown,
    CreditCardIcon,
    LogOutIcon,
    SparklesIcon,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
    Menubar,
    MenubarContent,
    MenubarGroup,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarTrigger,
} from "./ui/menubar";
import Link from "next/link";

const user = {
    name: "Toby Belhome",
    email: "contact@bundui.io",
    avatar: "/images/avatars/01.png",
};

export default function UserMenu({
    align,
}: {
    align: "end" | "center" | "start";
}) {
    const [open, setOpen] = React.useState(false);

    return (
        // <DropdownMenu open={open} onOpenChange={setOpen}>
        //     <DropdownMenuTrigger asChild>
        //         {/* <Button> */}
        //         <Avatar>
        //             <AvatarImage src="https://github.com/shadcn.png" />
        //             <AvatarFallback>CN</AvatarFallback>
        //         </Avatar>
        //         {/* <ChevronDown /> */}
        //         {/* </Button> */}
        //     </DropdownMenuTrigger>
        //     <DropdownMenuContent
        //         className="w-(--radix-dropdown-menu-trigger-width) min-w-50 rounded-lg"
        //         sideOffset={12}
        //     >
        //         <DropdownMenuLabel className="p-0 font-normal">
        //             <div className="flex items-center gap-2 px-1 py-1.5 text-center text-sm">
        //                 {/* <Avatar className="size-8 rounded-lg">
        //                     <AvatarImage src={user.avatar} alt={user.name} />
        //                     <AvatarFallback className="rounded-lg">
        //                         TB
        //                     </AvatarFallback>
        //                 </Avatar> */}
        //                 <div className="grid flex-1 text-left text-sm leading-tight">
        //                     <span className="truncate font-semibold">
        //                         {user.name}
        //                     </span>
        //                     <span className="text-muted-foreground truncate text-xs">
        //                         {user.email}
        //                     </span>
        //                 </div>
        //             </div>
        //         </DropdownMenuLabel>
        //         <DropdownMenuSeparator />
        //         <DropdownMenuGroup>
        //             <DropdownMenuItem className="hover:font-bold">
        //                 <SparklesIcon />
        //                 Upgrade to Pro
        //             </DropdownMenuItem>
        //         </DropdownMenuGroup>
        //         <DropdownMenuSeparator />
        //         <DropdownMenuGroup>
        //             <DropdownMenuItem className="hover:font-bold">
        //                 <BadgeCheckIcon />
        //                 Account
        //             </DropdownMenuItem>
        //             <DropdownMenuItem className="hover:font-bold">
        //                 <CreditCardIcon />
        //                 Billing
        //             </DropdownMenuItem>
        //         </DropdownMenuGroup>
        //         <DropdownMenuSeparator />
        //         <DropdownMenuItem className="text-red-600! hover:font-bold">
        //             <LogOutIcon className="text-red-600! hover:text-red-600!" />
        //             Log out
        //         </DropdownMenuItem>
        //     </DropdownMenuContent>
        // </DropdownMenu>

        <Menubar>
            <MenubarMenu>
                <MenubarTrigger className="cursor-pointer">
                    <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                </MenubarTrigger>
                <MenubarContent
                    className="min-w-50"
                    sideOffset={8}
                    align={align}
                >
                    <div className="flex items-center gap-2 px-1 py-1.5 text-center text-sm">
                        {/* <Avatar className="size-8 rounded-lg">
                           <AvatarImage src={user.avatar} alt={user.name} />
                           <AvatarFallback className="rounded-lg">
                               TB
                           </AvatarFallback>
                       </Avatar> */}
                        <div className="grid flex-1 text-left text-sm leading-tight">
                            <span className="truncate font-semibold">
                                {user.name}
                            </span>
                            <span className="text-muted-foreground truncate text-xs">
                                {user.email}
                            </span>
                        </div>
                    </div>
                    <MenubarGroup>
                        <MenubarItem className="hover:font-bold cursor-pointer">
                            <SparklesIcon />
                            Upgrade to Pro
                        </MenubarItem>
                    </MenubarGroup>

                    <MenubarGroup>
                        <Link href={"/tenant/user-profile"}>
                            <MenubarItem className="hover:font-bold cursor-pointer">
                                <BadgeCheckIcon />
                                Account
                            </MenubarItem>
                        </Link>
                        <MenubarItem className="hover:font-bold cursor-pointer">
                            <CreditCardIcon />
                            Billing
                        </MenubarItem>
                    </MenubarGroup>
                    <MenubarSeparator />
                    <MenubarItem className="text-red-600! hover:font-bold cursor-pointer">
                        <LogOutIcon className="text-red-600! hover:text-red-600!" />
                        Log out
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
        </Menubar>
    );
}
