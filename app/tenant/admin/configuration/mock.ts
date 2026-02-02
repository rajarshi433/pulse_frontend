import { StatusRow } from "./StatusTable";

export const MOCK_STATUS: StatusRow[] = [
  {
    id: "1",
    displayName: "Backlog",
    statusName: "ST_BACKLOG",
    initial: true,
    final: false,
    createdAt: "2024-01-01",
    updatedAt: "2024-03-01",
  },
  {
    id: "2",
    displayName: "In Progress",
    statusName: "ST_PROGRESS",
    initial: false,
    final: false,
    createdAt: "2024-01-05",
    updatedAt: "2024-03-05",
  },
  
];


export const MOCK_EVENTS = [
  {
    id: "e1",
    eventCode: "ISSUE_CREATED",
    description: "Triggered when issue is created",
    createdAt: "2024-01-01",
    updatedAt: "2024-03-01",
  },
  {
    id: "e2",
    eventCode: "STATUS_CHANGED_efesg gsgsgs gsgsgsg_ifhaeigf egeggergrger",
    description: "Triggered when workflow status changes hfshf hfgeh ehgeh ihwoeihfwoeif_prghwoeighwoiehg",
    createdAt: "2024-01-05",
    updatedAt: "2024-03-05",
  },
];

export const MOCK_ROLES = [
  {
    id: "r1",
    displayName: "Administrator",
    roleName: "ADMIN",
    createdAt: "2024-01-01",
    updatedAt: "2024-03-01",
  },
  {
    id: "r2",
    displayName: "Developer",
    roleName: "DEV",
    createdAt: "2024-01-05",
    updatedAt: "2024-03-05",
  },
];

export const MOCK_WORKSPACES = [
  {
    id: "w1",
    name: "Development",
    description: "Internal dev workspace",
    prefix: "DEV",
    suffix: "01",
    isActive: true,
    sequence: 1,
    createdAt: "2024-01-01",
    updatedAt: "2024-02-01",
  },
  {
    id: "w2",
    name: "QA",
    description: "Testing workspace",
    prefix: "QA",
    suffix: "02",
    isActive: false,
    sequence: 2,
    createdAt: "2024-01-05",
    updatedAt: "2024-02-10",
  },
];

export const MOCK_TRANSITIONS = [
  {
    id: "t1",
    buttonName: "Approve",
    color: "#16a34a",
    from: "Pending wefgwiuegf geugfiweugfwiugfiwugfuwifiwugf",
    to: "Approved",
    event: "APPROVE_EVENT",
    authRole: "Admin",
    nextRole: "Manager",
    type: "individual",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-02",
  },
  {
    id: "t2",
    buttonName: "Reject",
    color: "#dc2626",
    from: "Pending",
    to: "Rejected",
    event: "REJECT_EVENT",
    authRole: "Admin",
    nextRole: "User",
    type: "pool",
    createdAt: "2024-01-03",
    updatedAt: "2024-01-05",
  },
];

export type ParameterRow = {
  id: string;
  parameterName: string;

  workspace: string;
  dataType: string;
  fieldType: string;

  length: number;
  groupNo: number;
  groupPriority: number;
  parameterPriority: number;

  isEditable: boolean;
  isRequired: boolean;

  createdAt: string;
  updatedAt: string;
};

export const PARAMETER_MOCK_DATA: ParameterRow[] = [
  {
    id: crypto.randomUUID(),
    parameterName: "Title aeugfeufg eugfefg fuefgef uegfue fg fueg fgeufg efgiu",
    workspace: "DEV",
    dataType: "String",
    fieldType: "Text",
    length: 120,
    groupNo: 1,
    groupPriority: 1,
    parameterPriority: 1,
    isEditable: true,
    isRequired: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-02-01",
  },
  {
    id: crypto.randomUUID(),
    parameterName: "Description",
    workspace: "DEV",
    dataType: "String",
    fieldType: "Textarea",
    length: 500,
    groupNo: 1,
    groupPriority: 1,
    parameterPriority: 2,
    isEditable: true,
    isRequired: false,
    createdAt: "2024-01-02",
    updatedAt: "2024-02-02",
  },
  {
    id: crypto.randomUUID(),
    parameterName: "Priority",
    workspace: "QA",
    dataType: "Number",
    fieldType: "Dropdown",
    length: 2,
    groupNo: 2,
    groupPriority: 2,
    parameterPriority: 1,
    isEditable: true,
    isRequired: true,
    createdAt: "2024-01-05",
    updatedAt: "2024-02-10",
  },
  {
    id: crypto.randomUUID(),
    parameterName: "Due Date",
    workspace: "QA",
    dataType: "Date",
    fieldType: "DatePicker",
    length: 0,
    groupNo: 2,
    groupPriority: 2,
    parameterPriority: 2,
    isEditable: true,
    isRequired: false,
    createdAt: "2024-01-07",
    updatedAt: "2024-02-11",
  },
  {
    id: crypto.randomUUID(),
    parameterName: "Is Approved",
    workspace: "UAT",
    dataType: "Boolean",
    fieldType: "Checkbox",
    length: 1,
    groupNo: 3,
    groupPriority: 3,
    parameterPriority: 1,
    isEditable: false,
    isRequired: false,
    createdAt: "2024-01-10",
    updatedAt: "2024-02-15",
  },
  {
    id: crypto.randomUUID(),
    parameterName: "Estimated Cost",
    workspace: "PROD",
    dataType: "Decimal",
    fieldType: "Text",
    length: 10,
    groupNo: 4,
    groupPriority: 4,
    parameterPriority: 1,
    isEditable: true,
    isRequired: false,
    createdAt: "2024-01-12",
    updatedAt: "2024-02-18",
  },
];

export const VALUE_MOCK_DATA: ValueRow[] = [
  {
    id: crypto.randomUUID(),
    parameter: "Priority",
    value: "High",
  },
  {
    id: crypto.randomUUID(),
    parameter: "Priority",
    value: "Medium",
  },
  {
    id: crypto.randomUUID(),
    parameter: "Priority",
    value: "Low",
  },
  {
    id: crypto.randomUUID(),
    parameter: "Status",
    value: "Open",
  },
  {
    id: crypto.randomUUID(),
    parameter: "Status",
    value: "Closed",
  },
];

export const TEAM_USERS_MOCK = Array.from({ length: 87 }).map((_, i) => ({
  id: i + 1,
  email: `user${i + 1}@company.comifhehfgeigheruhgerughuregheurhgeurhguergeurhgerugiufuwiefgiwuegfwiuegfwuegfi`,
  fullName: `User ${i + 1}`,
  joinedAt: "12 Jan 2026",
}));