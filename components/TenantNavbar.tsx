import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "./ModeToggle";
import { SearchBar } from "./SearchBar";
import UserMenu from "./UserMenu";
import { IconPencilPlus, IconSquareRoundedPlus, IconSquareRoundedPlus2, IconSquareRoundedPlusFilled } from "@tabler/icons-react";
import { Button } from "./ui/button";
import Link from "next/link";

export function TenantNavbar() {
    return (
        <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
            <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
                <SidebarTrigger className="-ml-1" />
                <div>
                    <Separator
                        orientation="vertical"
                        className="mx-2 data-[orientation=vertical]:h-4"
                    />
                </div>
                <div className="flex items-center gap-6 sm:gap-10 md:gap-8 lg:gap-12 w-full">
                    <div className="flex items-center gap-4 w-full">
                        <h1 className="text-base font-medium hidden lg:block">Documents</h1>
                        <SearchBar />
                    </div>
                    <div className="ml-auto flex items-center justify-between gap-4 lg:gap-5">
                        <Link href={"/tenant/create"} className="h-10 m-0 p-0 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 flex items-center">
                            <IconSquareRoundedPlusFilled className="size-8"/>
                        </Link>
                        <ModeToggle />
                        <UserMenu align="end" />
                    </div>
                </div>
            </div>
        </header>
    );
}
