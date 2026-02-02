import { DataTable } from "@/components/DataTable"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

import { TenantSideBar } from "@/components/TenantSidebar"
import { TenantNavbar } from "@/components/TenantNavbar";

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 60)",
          "--header-height": "calc(var(--spacing) * 16)",
        } as React.CSSProperties
      }
    >
      <TenantSideBar/>
      <SidebarInset>
        <TenantNavbar />
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
