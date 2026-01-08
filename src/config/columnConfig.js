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
