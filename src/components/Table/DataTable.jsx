import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from '@tanstack/react-table';
import Pagination from './Pagination';
import TableActions from './TableActions';

const DataTable = ({
  data = { content: [], totalElements: 0, totalPages: 0, number: 0, size: 10 },
  columns = [],
  fetchData,
  loading = false,
  primaryKeys = [],
  showActions = true,
  showEditButton = true,
  showViewButton = true,
  editButtonDisabled = false,
  viewButtonDisabled = false,
  basePath = '',
  className = '',
}) => {
  // Pagination state - sync with backend response
  const [pagination, setPagination] = useState({
    pageIndex: data.number || 0,
    pageSize: data.size || 10,
  });
  
  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState('');
  
  // State for search input and trigger
  const [searchInput, setSearchInput] = useState('');
  const [searchTrigger, setSearchTrigger] = useState(0);
  
  // Use ref to prevent unnecessary re-renders and stale references
  const fetchDataRef = useRef(fetchData);
  fetchDataRef.current = fetchData;

  // Enhanced columns with formatting logic and actions
  const enhancedColumns = useMemo(() => {
    const baseColumns = columns.map(col => ({
      ...col,
      accessorKey: col.accessorKey || col.field,
      header: col.header,
      cell: ({ getValue, row }) => {
        const value = getValue();
        
        // Formatting logic based on column type
        if (col.type === 'date') {
          return formatDate(value);
        } else if (['integer', 'float', 'double'].includes(col.type)) {
          return <div style={{ textAlign: 'right' }}>{formatNumber(value, col.type)}</div>;
        } else if (col.type === 'amount') {
          return (
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
              <span>{row.original.currency || '₹'}</span>
              <span style={{ textAlign: 'right', flex: 1 }}>
                {formatAmount(value)}
              </span>
            </div>
          );
        }
        return <div style={{ textAlign: 'left' }}>{value}</div>;
      },
      // Use column definition flags for sorting and filtering
      enableSorting: col.sortable !== false,
      enableColumnFilter: col.filterable !== false,
    }));

    // Add actions column if enabled
    if (showActions) {
      baseColumns.push({
        id: 'actions',
        header: 'Actions',
        enableSorting: false,
        enableColumnFilter: false,
        cell: ({ row }) => {
          const rowData = row.original;
          const actionPath = primaryKeys.map(key => rowData[key]).join('/');
          
          return (
            <TableActions
              rowData={rowData}
              basePath={basePath}
              actionPath={actionPath}
              showEditButton={showEditButton}
              showViewButton={showViewButton}
              editButtonDisabled={editButtonDisabled}
              viewButtonDisabled={viewButtonDisabled}
            />
          );
        },
      });
    }

    return baseColumns;
  }, [columns, showActions, showEditButton, showViewButton, editButtonDisabled, viewButtonDisabled, basePath, primaryKeys]);

  // TanStack Table configuration - Manual mode only
  const table = useReactTable({
    data: data.content || [],
    columns: enhancedColumns,
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    pageCount: data.totalPages,
    state: {
      pagination,
      sorting,
      globalFilter,
    },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  // Sync pagination state with backend response
  useEffect(() => {
    setPagination({
      pageIndex: data.number || 0,
      pageSize: data.size || 10,
    });
  }, [data.number, data.size]);

  // Fetch data when table state changes
  const fetchDataCallback = useCallback(() => {
    if (fetchDataRef.current) {
      const sortField = sorting[0]?.id || columns[0]?.accessorKey || 'createdAt';
      const sortOrder = sorting[0]?.desc ? 'desc' : 'asc';
      
      fetchDataRef.current({
        page: pagination.pageIndex,
        size: pagination.pageSize,
        sortField,
        sortOrder,
        filters: { search: globalFilter },
      });
    }
  }, [pagination, sorting, globalFilter, columns]);

  // Handle search button click
  const handleSearchClick = useCallback(() => {
    setGlobalFilter(searchInput);
    setSearchTrigger(prev => prev + 1); // Trigger re-render
  }, [searchInput]);

  // Handle search input change
  const handleSearchInputChange = useCallback((e) => {
    setSearchInput(e.target.value);
  }, []);

  // Handle search input key press
  const handleSearchKeyPress = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSearchClick();
    }
  }, [handleSearchClick]);

  // Trigger fetch when pagination, sorting, or search changes
  useEffect(() => {
    fetchDataCallback();
  }, [fetchDataCallback, searchTrigger]);

  // Formatting functions
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const formatNumber = (value, type) => {
    if (value === null || value === undefined) return '';
    const num = Number(value);
    if (type === 'float' || type === 'double') {
      return num.toFixed(2);
    }
    return num.toLocaleString('en-IN');
  };

  const formatAmount = (value) => {
    if (value === null || value === undefined) return '₹0.00';
    const num = parseFloat(value);
    return num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div className={`data-table-container ${className}`}>
      {/* Search/Filter */}
      <div className="table-controls">
        <input
          type="text"
          placeholder="Search..."
          value={searchInput || ''}
          onChange={handleSearchInputChange}
          onKeyPress={handleSearchKeyPress}
          className="table-search-input"
        />
        <button 
          onClick={handleSearchClick}
          className="table-search-button"
          type="button"
        >
          Search
        </button>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th
                    key={header.id}
                    onClick={header.column.getCanSort() ? header.column.getToggleSortingHandler() : undefined}
                    className={header.column.getCanSort() ? 'sortable' : ''}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    {header.column.getCanSort() && (
                      <span className="sort-indicator">
                        {header.column.getIsSorted() === 'asc' ? ' ↑' : 
                         header.column.getIsSorted() === 'desc' ? ' ↓' : ' ↕'}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={enhancedColumns.length} className="loading-row">
                  <div className="loading-spinner">Loading...</div>
                </td>
              </tr>
            ) : table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={enhancedColumns.length} className="no-data-row">
                  No data available
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map(row => (
                <tr key={row.id} className="table-row">
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination
        table={table}
        totalElements={data.totalElements}
        pageIndex={pagination.pageIndex}
        pageSize={pagination.pageSize}
        onPageChange={(newPageIndex) => {
          setPagination(prev => ({ ...prev, pageIndex: newPageIndex }));
        }}
        onPageSizeChange={(newPageSize) => {
          setPagination({ pageIndex: 0, pageSize: newPageSize });
        }}
      />
    </div>
  );
};

export default DataTable;
