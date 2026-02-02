"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  IconCopy,
  IconCheck,
  IconActivity,
  IconUser,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
} from "@tabler/icons-react";

import {
  Card,
  CardHeader,
  CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

/* ====================================================== */

export type UserTrackingEvent = {
  id: string;
  eventCode: string;
  subjectMasterId: string;
  createdAt: string;
};

export type UserProfile = {
  fullName: string;
  email: string;
  joinedAt: string;
  roles: string[];
  events: UserTrackingEvent[];
};

type Props = {
  user: UserProfile;
};

/* ====================================================== */

export default function UserProfilePage({ user }: Props) {
  const [copied, setCopied] = React.useState(false);

  /* ================= Pagination ================= */

  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const totalPages = Math.max(
    1,
    Math.ceil(user.events.length / pageSize)
  );

  const pagedEvents = React.useMemo(() => {
    const start = (page - 1) * pageSize;
    return user.events.slice(start, start + pageSize);
  }, [user.events, page, pageSize]);

  React.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages]);

  /* ================= Utils ================= */

  const initials = user.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const copyEmail = async () => {
    await navigator.clipboard.writeText(user.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  /* ====================================================== */

  return (
    <div className="w-full p-8 space-y-8">

      {/* ================================================== */}
      {/* HERO */}
      {/* ================================================== */}

      <Card className="relative overflow-hidden rounded-3xl shadow-md border">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/5 pointer-events-none" />

        <CardContent className="relative flex flex-col md:flex-row items-start md:items-center gap-8 p-10">

          <div className="flex items-center justify-center size-24 rounded-3xl bg-primary/15 text-primary text-3xl font-bold">
            {initials}
          </div>

          <div className="flex-1 space-y-3">
            <h1 className="text-3xl font-semibold">{user.fullName}</h1>

            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              {user.email}
              <Button size="icon" variant="ghost" onClick={copyEmail}>
                {copied ? (
                  <IconCheck className="size-4 text-green-600" />
                ) : (
                  <IconCopy className="size-4" />
                )}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              Joined {user.joinedAt}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {user.roles.map((r) => (
                <Badge key={r} variant="secondary" className="rounded-full">
                  {r}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ================================================== */}
      {/* STATS */}
      {/* ================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<IconActivity />} label="Total Events" value={user.events.length} />
        <StatCard icon={<IconUser />} label="Roles" value={user.roles.length} />
        <StatCard icon={<IconActivity />} label="Member Since" value={user.joinedAt} />
      </div>

      {/* ================================================== */}
      {/* TABS */}
      {/* ================================================== */}

      <Tabs defaultValue="tracking">
        <TabsList>
          <TabsTrigger value="tracking">Activity Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="tracking">

          <Card className="rounded-3xl shadow-sm">

            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Activity Log</h3>
                <p className="text-sm text-muted-foreground">
                  Complete audit trail
                </p>
              </div>

              {/* page size */}
              <Select
                value={String(pageSize)}
                onValueChange={(v) => {
                  setPageSize(Number(v));
                  setPage(1);
                }}
              >
                <SelectTrigger className="w-28 h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[5, 10, 20, 50].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n} / page
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardHeader>

            {/* EVENTS */}
            <CardContent className="p-0">

              <div className="max-h-[420px] overflow-y-auto">

                {pagedEvents.map((e, i) => (
                  <motion.div
                    key={e.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="flex items-center justify-between px-6 py-4 border-b hover:bg-muted/40"
                  >
                    <div>
                      <p className="font-medium">{e.eventCode}</p>
                      <p className="text-xs text-muted-foreground">
                        {e.subjectMasterId}
                      </p>
                    </div>

                    <span className="text-xs text-muted-foreground">
                      {e.createdAt}
                    </span>
                  </motion.div>
                ))}

                {pagedEvents.length === 0 && (
                  <div className="py-16 text-center text-muted-foreground text-sm">
                    No activity yet
                  </div>
                )}
              </div>

              {/* ================================================== */}
              {/* PAGINATION BAR */}
              {/* ================================================== */}

              <div className="flex items-center justify-between px-6 py-3 border-t bg-muted/20">

                <span className="text-xs text-muted-foreground">
                  Page {page} of {totalPages}
                </span>

                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    disabled={page === 1}
                    onClick={() => setPage(1)}
                  >
                    <IconChevronsLeft className="size-4" />
                  </Button>

                  <Button
                    size="icon"
                    variant="ghost"
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    <IconChevronLeft className="size-4" />
                  </Button>

                  <Button
                    size="icon"
                    variant="ghost"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    <IconChevronRight className="size-4" />
                  </Button>

                  <Button
                    size="icon"
                    variant="ghost"
                    disabled={page === totalPages}
                    onClick={() => setPage(totalPages)}
                  >
                    <IconChevronsRight className="size-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

/* ====================================================== */
/* Stat Card */
/* ====================================================== */

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <Card className="rounded-2xl shadow-sm hover:shadow-md transition">
      <CardContent className="flex items-center gap-4 p-6">
        <div className="p-3 rounded-xl bg-muted">{icon}</div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-xl font-semibold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}