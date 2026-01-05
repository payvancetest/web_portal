import React, { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from '@tanstack/react-table';
import './Table.css';

const Table = ({ 
  data, 
  columns, 
  loading = false, 
  searchable = true,
  pagination = true,
  pageSize = 10,
  editAction = null,
  viewAction = null,
  deleteAction = null,
  approveAction = null,
  cancelAction = null,
  keyIssueAction = null,
  basePath = '',
  className = ''
}) => {
  // Process columns with custom formatting
  const processedColumns = useMemo(() => {
    return columns.map((col) => ({
      ...col,
      cell: ({ getValue, row }) => {
        const value = getValue();
        
        // Handle amount formatting
        if (col.type === 'amount') {
          const formattedValue = parseFloat(value).toLocaleString('en-IN', { 
            minimumFractionDigits: 2,
            maximumFractionDigits: 2 
          });
          return (
            <span 
              style={{ 
                fontWeight: 'bold',
                textAlign: 'right',
                display: 'block'
              }}
            >
              ₹{formattedValue}
            </span>
          );
        }
        
        // Handle date formatting
        if (col.type === 'date') {
          if (!value) return '-';
          return new Date(value).toLocaleDateString();
        }
        
        // Handle numeric formatting (right-aligned)
        if (['integer', 'float', 'double'].includes(col.type)) {
          return (
            <span style={{ textAlign: 'right', display: 'block' }}>
              {value}
            </span>
          );
        }
        
        // Handle status badges
        if (col.type === 'status') {
          return (
            <span className={`status-badge ${value}`}>
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </span>
          );
        }
        
        // Default formatting (left-aligned)
        return (
          <span style={{ textAlign: 'left', display: 'block' }}>
            {value || '-'}
          </span>
        );
      }
    }));
  }, [columns]);

  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState('');

  // Handle action navigation
  const handleAction = (actionType, row) => {
    window.location.href = `${basePath}/${actionType}/${row.id}`;
  };

  // Add actions column if any action prop is provided
  const tableColumns = useMemo(() => {
    const hasActions = editAction || viewAction || deleteAction || approveAction || cancelAction || keyIssueAction;
    
    if (hasActions) {
      return [
        ...processedColumns,
        {
          header: 'Actions',
          accessorKey: 'actions',
          cell: ({ row }) => {
            return (
            <div className="action-buttons">
              {editAction && (
                <button
                  className="action-btn"
                  title="Edit"
                  onClick={() => handleAction('edit', row)}
                >
                  <i className="bi bi-pencil"></i>
                </button>
              )}
              {viewAction && (
                <button
                  className="action-btn"
                  title="View"
                  onClick={() => handleAction('view', row)}
                >
                  <i className="bi bi-eye"></i>
                </button>
              )}
              {approveAction && (
                <button
                  className="action-btn approve-btn"
                  title="Approve"
                  onClick={() => handleAction('approve', row)}
                >
                  <i className="bi bi-check-circle"></i>
                </button>
              )}
              {cancelAction && (
                <button
                  className="action-btn cancel-btn"
                  title="Cancel"
                  onClick={() => handleAction('cancel', row)}
                >
                  <i className="bi bi-x-circle"></i>
                </button>
              )}
              {keyIssueAction && (
                <button
                  className="action-btn key-issue-btn"
                  title="Key Issue"
                  onClick={() => handleAction('keyIssue', row)}
                >
                  <i className="bi bi-key-fill"></i>
                </button>
              )}
              {deleteAction && (
                <button
                  className="action-btn"
                  title="Delete"
                  onClick={() => handleAction('delete', row)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              )}
            </div>
          );
        },
        },
      ];
    }
    return processedColumns;
  }, [processedColumns, editAction, viewAction, deleteAction, approveAction, cancelAction, keyIssueAction, basePath]);

  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      globalFilter,
    },
    initialState: {
      pagination: {
        pageSize,
      },
    },
  });

  return (
    <div className={`table-container ${className}`}>
      {/* Search Bar */}
      {searchable && (
        <div className="table-search">
          <div className="search-input-wrapper">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Search..."
              value={globalFilter ?? ''}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      )}

      {/* Table */}
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="table-header">
                    {header.isPlaceholder ? null : (
                      <div
                        className={`header-content ${
                          header.column.getCanSort() ? 'sortable' : ''
                        }`}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {header.column.getCanSort() && (
                          <span className="sort-indicator">
                            {{
                              asc: <i className="bi bi-arrow-up"></i>,
                              desc: <i className="bi bi-arrow-down"></i>,
                            }[header.column.getIsSorted()] ?? (
                              <i className="bi bi-arrow-down-up"></i>
                            )}
                          </span>
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={tableColumns.length} className="loading-cell">
                  <div className="loading-spinner">
                    <div className="spinner"></div>
                    <span>Loading...</span>
                  </div>
                </td>
              </tr>
            ) : table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={tableColumns.length} className="empty-cell">
                  <div className="empty-state">
                    <i className="bi bi-inbox"></i>
                    <span>No data available</span>
                  </div>
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="table-row">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="table-cell">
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
      {pagination && (
        <div className="table-pagination">
          <div className="pagination-info">
            Showing {table.getRowModel().rows.length} of {data.length} results
          </div>
          <div className="pagination-controls">
            <button
              className="pagination-btn"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              <i className="bi bi-chevron-double-left"></i>
            </button>
            <button
              className="pagination-btn"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <span className="page-info">
              Page {table.getState().pagination.pageIndex + 1} of{' '}
              {table.getPageCount()}
            </span>
            <button
              className="pagination-btn"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
            <button
              className="pagination-btn"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              <i className="bi bi-chevron-double-right"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Table;
