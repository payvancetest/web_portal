// Table column configurations
export const subscriptionPlanColumns = [
  {
    header: 'Plan Name',
    accessorKey: 'name',
  },
  {
    header: 'Price',
    accessorKey: 'price',
    type: 'amount',
  },
  {
    header: 'Duration',
    accessorKey: 'duration',
  },
  {
    header: 'Users',
    accessorKey: 'users',
    type: 'integer',
  },
  {
    header: 'Features',
    accessorKey: 'features',
  },
  {
    header: 'Status',
    accessorKey: 'status',
    type: 'status',
  },
  {
    header: 'Created Date',
    accessorKey: 'createdDate',
    type: 'date',
  },
];
