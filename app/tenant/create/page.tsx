import CreateIssuePage from "@/components/RenderFormView";
import RenderFormView from "@/components/RenderFormView";
import RenderFormCreatePage from "./RenderFormCreatePage";

export type ParameterValue = {
    id: number;
    parameterId: number;
    parameterValue: string;
    parameterValuePriority: number;
};

export type Parameter = {
    id: number;
    parameterName: string;
    isRequired: boolean;
    isEditable: boolean;
    groupNo: number;
    groupPriority: number;
    proupPropertyPriority: number;
    fieldType:
        | "text"
        | "number"
        | "textarea"
        | "dropdown"
        | "radio"
        | "checkbox"
        | "date"
        | "code";
    dataType: "string" | "number" | "boolean" | "date";
    dataLength: number | null;
    parameterValues: ParameterValue[] | null;
    isRollable: boolean;
};

export const mockParameters: Parameter[] = [
    /* ======================================================
     GROUP 1 → Basic Info (priority 1)
  ====================================================== */

    {
        id: 1,
        parameterName: "Issue Title",
        isRequired: true,
        isEditable: true,
        groupNo: 1,
        groupPriority: 1,
        proupPropertyPriority: 1,
        fieldType: "text",
        dataType: "string",
        dataLength: 150,
        parameterValues: null,
        isRollable: true,
    },
    {
        id: 2,
        parameterName: "Description",
        isRequired: true,
        isEditable: true,
        groupNo: 1,
        groupPriority: 1,
        proupPropertyPriority: 2,
        fieldType: "textarea",
        dataType: "string",
        dataLength: 1000,
        parameterValues: null,
        isRollable: true,
    },
    {
        id: 3,
        parameterName: "Priority",
        isRequired: true,
        isEditable: true,
        groupNo: 1,
        groupPriority: 1,
        proupPropertyPriority: 3,
        fieldType: "dropdown",
        dataType: "string",
        dataLength: null,
        isRollable: false,
        parameterValues: [
            {
                id: 1,
                parameterId: 3,
                parameterValue: "Low",
                parameterValuePriority: 1,
            },
            {
                id: 2,
                parameterId: 3,
                parameterValue: "Medium",
                parameterValuePriority: 2,
            },
            {
                id: 3,
                parameterId: 3,
                parameterValue: "High",
                parameterValuePriority: 3,
            },
            {
                id: 4,
                parameterId: 3,
                parameterValue: "Critical",
                parameterValuePriority: 4,
            },
        ],
    },

    /* ======================================================
     GROUP 2 → Assignment (priority 2)
  ====================================================== */

    {
        id: 4,
        parameterName: "Assignee",
        isRequired: false,
        isEditable: true,
        groupNo: 2,
        groupPriority: 2,
        proupPropertyPriority: 1,
        fieldType: "dropdown",
        dataType: "string",
        dataLength: null,
        isRollable: false,
        parameterValues: [
            {
                id: 10,
                parameterId: 4,
                parameterValue: "John",
                parameterValuePriority: 1,
            },
            {
                id: 11,
                parameterId: 4,
                parameterValue: "Alice",
                parameterValuePriority: 2,
            },
            {
                id: 12,
                parameterId: 4,
                parameterValue: "Mike",
                parameterValuePriority: 3,
            },
        ],
    },
    {
        id: 5,
        parameterName: "Estimate (hours)",
        isRequired: false,
        isEditable: true,
        groupNo: 2,
        groupPriority: 2,
        proupPropertyPriority: 2,
        fieldType: "number",
        dataType: "number",
        dataLength: null,
        parameterValues: null,
        isRollable: false,
    },
    {
        id: 6,
        parameterName: "Start Date",
        isRequired: false,
        isEditable: true,
        groupNo: 2,
        groupPriority: 2,
        proupPropertyPriority: 3,
        fieldType: "date",
        dataType: "date",
        dataLength: null,
        parameterValues: null,
        isRollable: false,
    },

    /* ======================================================
     GROUP 3 → Additional Settings (priority 3)
  ====================================================== */

    {
        id: 7,
        parameterName: "Environment",
        isRequired: false,
        isEditable: true,
        groupNo: 3,
        groupPriority: 3,
        proupPropertyPriority: 1,
        fieldType: "radio",
        dataType: "string",
        dataLength: null,
        isRollable: false,
        parameterValues: [
            {
                id: 20,
                parameterId: 7,
                parameterValue: "Dev",
                parameterValuePriority: 1,
            },
            {
                id: 21,
                parameterId: 7,
                parameterValue: "QA",
                parameterValuePriority: 2,
            },
            {
                id: 22,
                parameterId: 7,
                parameterValue: "Prod",
                parameterValuePriority: 3,
            },
        ],
    },
    {
        id: 8,
        parameterName: "Notify Watchers",
        isRequired: false,
        isEditable: true,
        groupNo: 3,
        groupPriority: 3,
        proupPropertyPriority: 2,
        fieldType: "checkbox",
        dataType: "boolean",
        dataLength: null,
        isRollable: false,
        parameterValues: [
            {
                id: 30,
                parameterId: 8,
                parameterValue: "Send Email Notifications",
                parameterValuePriority: 1,
            },
        ],
    },
];

export default function Page() {
    return (
        <>
            <RenderFormCreatePage />
        </>
    );
}
