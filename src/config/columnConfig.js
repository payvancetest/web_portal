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

// Helper function to create custom columns
export const createColumn = (config) => ({
  // Default properties
  type: COLUMN_TYPES.TEXT,
  sortable: true,
  filterable: true,
  width: 150,
  headerAlign: 'left',
  align: 'left',
  
  // Override with provided config
  ...config,
  
  // Ensure required properties
  accessorKey: config.accessorKey || config.field,
  header: config.header || (config.accessorKey || config.field),
});

// Example column configurations for different entities
export const USER_COLUMNS = [
  { accessorKey: 'id', header: 'ID', type: 'integer', width: 80 },
  { accessorKey: 'name', header: 'Name', width: 200 },
  { accessorKey: 'email', header: 'Email', width: 250 },
  { accessorKey: 'phone', header: 'Phone', width: 150 },
  { accessorKey: 'role', header: 'Role', width: 120 },
  { accessorKey: 'createdAt', header: 'Created On', type: 'date', width: 120 },
  { accessorKey: 'status', header: 'Status', width: 100 },
];

export const PRODUCT_COLUMNS = [
  { accessorKey: 'id', header: 'ID', type: 'integer', width: 80 },
  { accessorKey: 'name', header: 'Product Name', width: 250 },
  { accessorKey: 'category', header: 'Category', width: 150 },
  { accessorKey: 'brand', header: 'Brand', width: 150 },
  { accessorKey: 'price', header: 'Price', type: 'amount', width: 120 },
  { accessorKey: 'stock', header: 'Stock', type: 'integer', width: 100 },
  { accessorKey: 'rating', header: 'Rating', type: 'float', width: 100 },
  { accessorKey: 'status', header: 'Status', width: 100 },
];

export const LICENSE_COLUMNS = [
  { accessorKey: 'id', header: 'ID', type: 'integer', width: 80 },
  { accessorKey: 'licenseKey', header: 'License Key', width: 150 },
  { accessorKey: 'productName', header: 'Product', width: 200 },
  { accessorKey: 'clientName', header: 'Client', width: 200 },
  { accessorKey: 'quantity', header: 'Quantity', type: 'integer', width: 100 },
  { accessorKey: 'amount', header: 'Amount', type: 'amount', width: 150 },
  { accessorKey: 'issuedDate', header: 'Issued Date', type: 'date', width: 120 },
  { accessorKey: 'expiryDate', header: 'Expiry Date', type: 'date', width: 120 },
  { accessorKey: 'status', header: 'Status', width: 100 },
];

// Helper function to get columns for an entity
export const getEntityColumns = (entityType, customColumns = []) => {
  const baseColumns = ENTITY_COLUMNS[entityType.toUpperCase()] || [];
  
  // Merge with custom columns
  const mergedColumns = [...baseColumns];
  
  customColumns.forEach(customCol => {
    const existingIndex = mergedColumns.findIndex(col => 
      (col.accessorKey || col.field) === (customCol.accessorKey || customCol.field)
    );
    if (existingIndex >= 0) {
      // Update existing column
      mergedColumns[existingIndex] = { ...mergedColumns[existingIndex], ...customCol };
    } else {
      // Add new column
      mergedColumns.push(createColumn(customCol));
    }
  });
  
  return mergedColumns;
};

// Entity column mappings
export const ENTITY_COLUMNS = {
  USERS: USER_COLUMNS,
  PRODUCTS: PRODUCT_COLUMNS,
  LICENSES: LICENSE_COLUMNS,
};
