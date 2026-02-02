import { TEAM_USERS_MOCK } from "../admin/configuration/mock";
import TeamsTable from "./TeamsTable";

export const MOCK_ROLES = [
    { id: 1, name: "Admin" },
    { id: 2, name: "Manager" },
    { id: 3, name: "Reviewer" },
    { id: 4, name: "Member" },
    { id: 5, name: "Viewer" },
];

import { TeamUserRow } from "./TeamsTable";

export const MOCK_TEAM_USERS: TeamUserRow[] = [
    {
        id: "u1",
        name: "Rajarshi Manna",
        email: "rajarshi@pulse.app",
        isActive: true,
        roles: [
            { id: 1, name: "Admin" },
            { id: 2, name: "Admin" },
            { id: 3, name: "Admin" },
            { id: 4, name: "Admin" },
            { id: 5, name: "Admin" },
            { id: 1, name: "Admin" },
            { id: 1, name: "Admin" },
            { id: 1, name: "Admin" },
            { id: 1, name: "Admin" },
        ],
    },
    {
        id: "u2",
        name: "Aisha Khan",
        email: "aisha.khan@pulse.app",
        isActive: true,
        roles: [{ id: 2, name: "Manager" }],
    },
    {
        id: "u3",
        name: "Daniel Lee",
        email: "daniel.lee@pulse.app",
        isActive: true,
        roles: [{ id: 4, name: "Member" }],
    },
    {
        id: "u4",
        name: "Priya Sharma",
        email: "priya.sharma@pulse.app",
        isActive: false,
        roles: [{ id: 5, name: "Viewer" }],
    },
    {
        id: "u5",
        name: "Mohit Verma",
        email: "mohit.verma@pulse.app",
        isActive: true,
        roles: [
            { id: 2, name: "Manager" },
            { id: 3, name: "Reviewer" },
        ],
    },

    /* ---------- more rows for pagination ---------- */

    ...Array.from({ length: 20 }).map((_, i) => ({
        id: `u${i + 6}`,
        name: `User ${i + 6}`,
        email: `user${i + 6}@pulse.app`,
        isActive: i % 4 !== 0,
        roles: [
            {
                id: (i % 5) + 1,
                name: ["Admin", "Manager", "Reviewer", "Member", "Viewer"][
                    i % 5
                ],
            },
        ],
    })),
];

export default function Page() {
    return (
        <div className="my-6 mr-2">
            <TeamsTable data={MOCK_TEAM_USERS} />
        </div>
    );
}
