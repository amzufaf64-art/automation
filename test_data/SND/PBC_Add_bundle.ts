// Test data for: tests/SND/PBC_Add_bundle.spec.ts
// Edit the values here; the automation steps stay in the spec file.
// Each value must match the text shown in the app exactly (including capital letters).

export const pbcAddBundleData = {
    // Primary product: the text typed in the box (the first suggestion is then selected)
    primaryProduct: 'ETMA0049',

    // Secondary product: the text typed in the box, and the exact result clicked in the list
    secondaryProductSearch: 'N6000591',
    secondaryProductOption: 'N6000591 - Monthly 2.5GB',

    // Option chosen in the dropdown before the dealer codes
    type: 'INTERNAL',

    // Dealer code: the text typed in the box (the first suggestion is then selected)
    dealerCode: 'Kimiya Telecom Company (MD000050)',

    // Start date and time picked in the first date picker
    // (date format is YYYY-MM-DD, period is 'AM' or 'PM')
    startDate: { date: '2026-12-15', hour: '10', minute: '30', period: 'PM' },

    // End date and time picked in the second date picker
    endDate: { date: '2026-12-25', hour: '10', minute: '30', period: 'PM' },

    // Status chosen in the last dropdown
    status: 'DISABLED',
};
