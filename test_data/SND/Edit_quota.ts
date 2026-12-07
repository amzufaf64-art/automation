// Test data for: tests/SND/Add_quota.spec.ts
// Edit the values here; the automation steps stay in the spec file.
// Each value must match the text shown in the app exactly (including capital letters).

export const addQuotaData = {
    // Option chosen in the first dropdown
    type: 'INTERNAL',

    // Dealer code: the text typed in the search box, and the exact result clicked in the list
    dealerCodeSearch: 'MAQ',
    dealerCodeOption: 'MAQ (21)',

    // Inventory: the text typed in the search box, and the exact result clicked in the list
    inventorySearch: 'ETD20137',
    inventoryOption: 'ETD20137 - EVD Bluetooth Thermal Printer',

    // Quota values
    minimumQuota: '10',
    maximumQuota: '20',
    baselineQuota: '15',

    // Start date and time picked in the first date picker
    // (date format is YYYY-MM-DD, period is 'AM' or 'PM')
    startDate: { date: '2026-12-15', hour: '10', minute: '30', period: 'PM' },

    // End date and time picked in the second date picker
    endDate: { date: '2026-12-25', hour: '10', minute: '30', period: 'PM' },

    // Status chosen in the last dropdown
    status: 'INACTIVE',
};
