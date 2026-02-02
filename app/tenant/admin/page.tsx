"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

import {
    IconUserPlus,
    IconSettings,
    IconUsers,
    IconBuildingSkyscraper,
    IconArrowRight,
} from "@tabler/icons-react";

/* ======================================================
   Animations
====================================================== */

const container = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 120,
            damping: 14,
        },
    },
};

/* ======================================================
   Tile Component
====================================================== */

function Tile({ title, desc, icon: Icon, href, large }: any) {
    const router = useRouter();

    return (
        <motion.div variants={item} whileHover={{ y: -6 }} className="h-full">
            <Card
                onClick={() => router.push(href)}
                className={`
                    relative overflow-hidden
                    cursor-pointer
                    rounded-3xl
                    p-8
                    flex flex-col justify-between
                    border
                    bg-card
                    transition-all duration-300
                    group
          ${large ? "min-h-80" : "min-h-45"}
        `}
            >
                {/* ===== Glow background on hover ===== */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-primary/5" />

                {/* ===== Animated shine sweep ===== */}
                <div className="absolute -inset-full rotate-12 bg-gradient-to-r from-transparent via-primary/10 to-transparent group-hover:translate-x-[200%] transition-transform duration-1000" />

                <div className="relative space-y-6">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-primary/20">
                        <Icon className="size-7" />
                    </div>

                    {/* Text */}
                    <div>
                        <h3 className="text-lg font-semibold">{title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                            {desc}
                        </p>
                    </div>
                </div>

                {/* Arrow */}
                <div className="relative flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-6px] group-hover:translate-x-0">
                    Open
                    <IconArrowRight className="size-4" />
                </div>

                {/* Shadow bloom */}
                <div className="absolute inset-0 rounded-3xl shadow-lg opacity-0 group-hover:opacity-100 transition pointer-events-none" />
            </Card>
        </motion.div>
    );
}

/* ======================================================
   Page
====================================================== */

export default function Page() {
    return (
        <div className="p-10 space-y-10 ">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <div className="justify-self-start">
                    <h1 className="text-3xl font-bold tracking-tight">
                        Admin Panel
                    </h1>
                    <p className="text-muted-foreground">
                        Manage tenants, users and system configuration
                    </p>
                </div>
            </motion.div>

            {/* Grid */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="
          grid gap-6
          grid-cols-1
          md:grid-cols-3
        "
            >
                {/* Large */}
                <div className="md:col-span-2">
                    <Tile
                        title="Join Requests"
                        desc="Approve or reject new tenant access"
                        icon={IconUserPlus}
                        href="/tenant/admin/join-requests"
                        large
                    />
                </div>

                <Tile
                    title="Configuration"
                    desc="Manage parameters & settings"
                    icon={IconSettings}
                    href="/tenant/admin/configuration"
                />

                <Tile
                    title="User Management"
                    desc="Roles, permissions & accounts"
                    icon={IconUsers}
                    href="/tenant/admin/manage-users"
                />

                <div className="md:col-span-2">
                    <Tile
                        title="Tenant Info"
                        desc="Plans, billing and tenant metadata"
                        icon={IconBuildingSkyscraper}
                        href="/tenant/admin/tenant-info"
                        large
                    />
                </div>
            </motion.div>
        </div>
    );
}
