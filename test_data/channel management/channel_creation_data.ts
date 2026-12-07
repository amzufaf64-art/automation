// Test data for: tests/channel management/channel_creation.spec.ts
// Edit the values here; the automation steps stay in the spec file.

export const channelCreationData = {
    // 1. Classification
    classificationName: 'Test channel',
    classificationType: 'Channel Based',

    // 2. Channel
    channelName: 'Test',
    channelType: 'Division',
    shortCode: 'DD',
    popoverOption: 'EBU',

    // 3. Sub channel (hierarchy)
    hierarchyName: 'Test hierarchy',
    hierarchyLevel: '2',
    module: 'UserManagement',
    action: 'UserManagement_CREATEUSER',
    fileName: 'My File',
};
