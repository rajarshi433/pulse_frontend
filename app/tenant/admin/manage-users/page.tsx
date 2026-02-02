"use client";

import UserManagementTable, { UserRow } from "./UserManagementTable";

export const MOCK_ROLES = [
    {
        id: 1,
        name: "ADMIN",
    },
    {
        id: 2,
        name: "SUPERUSER",
    },
    {
        id: 3,
        name: "DEVELOPER",
    },
    {
        id: 4,
        name: "DEPLOYER",
    },
    {
        id: 5,
        name: "REVIEWER",
    },
];

export const MOCK_USERS: UserRow[] = [
    {
        id: "u1",
        email: "rajarshi.manna@company.com",
        name: "Rajarshi Manna",
        isActive: true,
        roles: [
            {
                id: 1,
                name: "ADMIN",
            },
            {
                id: 2,
                name: "SUPERUSER",
            },
            {
                id: 3,
                name: "DEVELOPER",
            },
        ],
    },
    {
        id: "u2",
        email: "rajarshi.manna@company.com",
        name: "Rajarshi Mgiugii",
        isActive: false,
        roles: [
            {
                id: 1,
                name: "ADMIN",
            },
            {
                id: 2,
                name: "SUPERUSER",
            },
            {
                id: 3,
                name: "DEVELOPER",
            },
            {
                id: 4,
                name: "DEPLOYER",
            },
            {
                id: 5,
                name: "REVIEWER",
            },
        ],
    },
    {
        id: "u3",
        email: "rajarshi.manna@company.com",
        name: "Rajarshi Manna",
        isActive: true,
        roles: [
            {
                id: 1,
                name: "ADMIN",
            },
            {
                id: 2,
                name: "SUPERUSER",
            },
            {
                id: 3,
                name: "DEVELOPER",
            },
            {
                id: 4,
                name: "DEPLOYER",
            },
            {
                id: 5,
                name: "REVIEWER",
            },
        ],
    },
];

export default function Page() {
    return (
        <div className="flex flex-1 flex-col mr-2">
            <div className="@container/main flex flex-1 flex-col gap-2">
                <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                    <UserManagementTable
                        data={MOCK_USERS}
                        allRoles={MOCK_ROLES}
                    />
                </div>
            </div>
        </div>
    );
}
