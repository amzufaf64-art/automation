// Test data for: tests/Hierarchy and Permission/hierarchies.spec.ts
// Edit the values here; the automation steps stay in the spec file.
// Each value must match the text shown in the app exactly (including capital letters).

export const hierarchiesData = {
    // 1. Create hierarchy
    hierarchyName: 'TEST Hierarchy AM',
    parentHierarchy: 'Distributor Admin',
    ownerDivision: 'SND',

    // 2. Create permission (the name typed in the 'Permission name' field)
    permissionName: 'TEST permission AM',

    // 3. Assign permission: the same permission as it appears in the list
    //    (written in capitals there, so it is a separate value from the one above)
    permissionInList: 'TEST PERMISSION AM',

    // 4. Assign domain to the hierarchy
    domain: 'Partner Management',
};
