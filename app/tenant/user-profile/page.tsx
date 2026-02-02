import UserProfilePage from "./UserProfilePage";

export default function Page() {
    return (
        <>
            <UserProfilePage
                user={{
                    fullName: "Rajarshi Manna",
                    email: "rajarshi@email.com",
                    joinedAt: "2024-05-11",
                    roles: ["Admin", "Workflow Manager"],
                    events: [
                        {
                            id: "1",
                            eventCode: "LOGIN_SUCCESS",
                            subjectMasterId: "USR-101",
                            createdAt: "2026-01-29 10:12",
                        },
                        {
                            id: "2",
                            eventCode: "WORKFLOW_CREATED",
                            subjectMasterId: "WF-221",
                            createdAt: "2026-01-29 11:45",
                        },
                    ],
                }}
            />
        </>
    );
}
