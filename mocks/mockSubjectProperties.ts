/* =====================================================
   Demo data for ViewIssuePage
   Matches t_subject_property response
===================================================== */

export const mockSubjectProperties = [
    /* =====================================================
     BASIC INFO
  ===================================================== */

    {
        id: 1,
        alphaCode: "BUG-1042",
        textValue: null,
        clobValue: null,
        numberValue: null,
        parameter: {
            id: 101,
            parameterName: "Issue Key",
            fieldType: "text",
            isRequired: true,
            isEditable: true,
            groupNo: 1,
            groupPriority: 1,
            proupPropertyPriority: 1,
            parameterValues: [],
            isRollable: true
        },
    },

    {
        id: 2,
        textValue: "Login button not working on Safari",
        alphaCode: null,
        clobValue: null,
        numberValue: null,
        parameter: {
            id: 102,
            parameterName: "Title",
            fieldType: "text",
            isRequired: true,
            isEditable: true,
            groupNo: 1,
            groupPriority: 1,
            proupPropertyPriority: 2,
            parameterValues: [],
        },
    },

    /* =====================================================
     DESCRIPTION (ROLLABLE + TEXTAREA)
  ===================================================== */

    {
        id: 3,
        clobValue:
            "User clicks login but nothing happens. No network call triggered.",
        textValue: null,
        alphaCode: null,
        numberValue: null,
        parameter: {
            id: 103,
            parameterName: "Description",
            fieldType: "textarea",
            isRequired: true,
            isEditable: false,
            groupNo: 1,
            groupPriority: 1,
            proupPropertyPriority: 3,
            isRollable: true,
            parameterValues: [],
        },
    },

    {
        id: 4,
        clobValue: "Occurs only on Safari 17. Chrome + Firefox working fine.",
        textValue: null,
        alphaCode: null,
        numberValue: null,
        parameter: {
            id: 103, // SAME ID -> rollable
            parameterName: "Description",
            fieldType: "textarea",
            isRequired: true,
            isEditable: true,
            groupNo: 1,
            groupPriority: 1,
            proupPropertyPriority: 3,
            isRollable: true,
            parameterValues: [],
        },
    },

    /* =====================================================
     CLASSIFICATION
  ===================================================== */

    {
        id: 5,
        alphaCode: "2",
        textValue: null,
        clobValue: null,
        numberValue: null,
        parameter: {
            id: 201,
            parameterName: "Priority",
            fieldType: "dropdown",
            isEditable: true,
            groupNo: 2,
            groupPriority: 2,
            proupPropertyPriority: 1,
            parameterValues: [
                { id: 1, parameterValue: "Low" },
                { id: 2, parameterValue: "Medium" },
                { id: 3, parameterValue: "High" },
                { id: 4, parameterValue: "Critical" },
            ],
        },
    },

    {
        id: 6,
        textValue: "2026-01-20 16:34:08",
        parameter: {
            id: 202,
            parameterName: "Start Date",
            fieldType: "date",
            isEditable: false,
            groupNo: 2,
            groupPriority: 2,
            proupPropertyPriority: 2,
            parameterValues: [],
        },
    },

    {
        id: 7,
        numberValue: 12,
        parameter: {
            id: 203,
            parameterName: "Estimate (hours)",
            fieldType: "number",
            isEditable: true,
            groupNo: 2,
            groupPriority: 2,
            proupPropertyPriority: 3,
            parameterValues: [],
        },
    },

    /* =====================================================
     CODE FIELD
  ===================================================== */

    {
        id: 8,
        clobValue: `function login() {
  console.log("clicked");
  // TODO: fix API call
}`,
        parameter: {
            id: 301,
            parameterName: "Reproduction Script",
            fieldType: "code",
            isEditable: true,
            groupNo: 3,
            groupPriority: 3,
            proupPropertyPriority: 1,
            parameterValues: [],
        },
    },

    /* =====================================================
     READ ONLY FIELD
  ===================================================== */

    {
        id: 9,
        alphaCode: "SYSTEM",
        parameter: {
            id: 302,
            parameterName: "Created By",
            fieldType: "text",
            isEditable: true,
            groupNo: 3,
            groupPriority: 3,
            proupPropertyPriority: 2,
            parameterValues: [],
        },
    },

    {
        id: 10,
        clobValue:
            "desc 2",
        textValue: null,
        alphaCode: null,
        numberValue: null,
        parameter: {
            id: 103,
            parameterName: "Description",
            fieldType: "textarea",
            isRequired: true,
            isEditable: true,
            groupNo: 1,
            groupPriority: 1,
            proupPropertyPriority: 3,
            isRollable: true,
            parameterValues: [],
        },
    }
];
