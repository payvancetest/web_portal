// ======================================
// COLUMN CONFIGURATION SYSTEM
// ======================================

// Column types for different data formats
export const COLUMN_TYPES = {
  TEXT: 'text',
  NUMBER: 'integer',
  FLOAT: 'float',
  DATE: 'date',
  DATETIME: 'datetime',
  BOOLEAN: 'boolean',
  AMOUNT: 'amount',
  EMAIL: 'email',
  PHONE: 'phone',
  STATUS: 'status',
  ACTIONS: 'actions',
};

// ======================================
// LICENSE BATCH COLUMNS
// ======================================
export const LICENSE_BATCH_COLUMNS = [
  { accessorKey: 'licenseModelId', header: 'Plan ID', type: 'integer', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'totalActivations', header: 'Total Activations', type: 'integer', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'resalePrice', header: 'Resale Price', type: 'amount', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'vendorDiscountId', header: 'Vendor Discount ID', type: 'integer', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'costPrice', header: 'Cost Price', type: 'amount', sortable: true, filterable: true, width: 120 },
];

// ======================================
// LICENSE KEYS COLUMNS
// ======================================
export const LICENSE_KEYS_COLUMNS = [
  { accessorKey: 'plainCode', header: 'License Key', type: 'text', sortable: true, filterable: true, width: 150 },
  { accessorKey: 'status', header: 'Status', type: 'status', sortable: true, filterable: true, width: 100 },
  { accessorKey: 'issuedToEmail', header: 'Issued To Email', type: 'email', sortable: true, filterable: true, width: 200 },
  { accessorKey: 'issuedToPhone', header: 'Issued To Phone', type: 'phone', sortable: true, filterable: true, width: 150 },
  { accessorKey: 'vendorBatchId', header: 'Batch ID', type: 'integer', sortable: true, filterable: true, width: 100 },
  { accessorKey: 'createdAt', header: 'Created At', type: 'datetime', sortable: true, filterable: true, width: 150 },
  { accessorKey: 'updatedAt', header: 'Updated At', type: 'datetime', sortable: true, filterable: true, width: 150 },
];

// ======================================
// VENDOR DISCOUNT COLUMNS
// ======================================
export const VENDOR_DISCOUNT_COLUMNS = [
  { accessorKey: 'id', header: 'ID', type: 'integer', sortable: true, filterable: true, width: 80 },
  { accessorKey: 'name', header: 'Discount Name', type: 'text', sortable: true, filterable: true, width: 200 },
  { accessorKey: 'type', header: 'Type', type: 'text', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'value', header: 'Value', type: 'amount', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'effectiveDate', header: 'Effective Date', type: 'date', sortable: true, filterable: true, width: 150 },
];

// ======================================
// REFERRAL PROGRAM COLUMNS
// ======================================
export const REFERRAL_PROGRAM_COLUMNS = [
  { accessorKey: 'id', header: 'ID', type: 'integer', sortable: true, filterable: true, width: 80 },
  { accessorKey: 'code', header: 'Referral Code', type: 'text', sortable: true, filterable: true, width: 150 },
  { accessorKey: 'name', header: 'Referral Name', type: 'text', sortable: true, filterable: true, width: 200 },
  { accessorKey: 'rewardType', header: 'Reward Type', type: 'text', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'rewardValue', header: 'Reward Value', type: 'amount', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'rewardPercentage', header: 'Reward %', type: 'float', sortable: true, filterable: true, width: 100 },
  { accessorKey: 'maxPerReferrer', header: 'Max Per Referrer', type: 'integer', sortable: true, filterable: true, width: 150 },
  { accessorKey: 'ownerType', header: 'Owner Type', type: 'text', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'status', header: 'Status', type: 'text', sortable: true, filterable: true, width: 100 },
];

// ======================================
// OFFER MANAGEMENT COLUMNS
// ======================================
export const OFFER_MANAGEMENT_COLUMNS = [
  { accessorKey: 'id', header: 'ID', type: 'integer', sortable: true, filterable: true, width: 80 },
  { accessorKey: 'code', header: 'Offer Code', type: 'text', sortable: true, filterable: true, width: 150 },
  { accessorKey: 'discountType', header: 'Discount Type', type: 'text', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'discountValue', header: 'Discount Value', type: 'amount', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'discountPercentage', header: 'Discount %', type: 'float', sortable: true, filterable: true, width: 100 },
  { accessorKey: 'currency', header: 'Currency', type: 'text', sortable: true, filterable: true, width: 80 },
  { accessorKey: 'validFrom', header: 'Valid From', type: 'date', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'validTo', header: 'Valid To', type: 'date', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'maxUses', header: 'Max Uses', type: 'integer', sortable: true, filterable: true, width: 100 },
  { accessorKey: 'status', header: 'Status', type: 'text', sortable: true, filterable: true, width: 100 },
];

// ======================================
// REDEMPTION COLUMN
// ======================================
export const REDEMPTION_COLUMNS = [
  { accessorKey: 'referredTenantId', header: 'Tenant ID', type: 'integer', sortable: true, filterable: true, width: 20 },
  { accessorKey: 'referredTenantName', header: 'Referred Tenant Name', type: 'text', sortable: true, filterable: true, width: 220 },
  { accessorKey: 'rewardedAmount', header: 'Reward Amount', type: 'amount', sortable: true, filterable: true, width: 10 },
  { accessorKey: 'status', header: 'Status', type: 'status', sortable: true, filterable: true, width: 120 },
  { accessorKey: 'createdAt', header: 'Created At', type: 'date', sortable: true, filterable: true, width: 150 },
];

