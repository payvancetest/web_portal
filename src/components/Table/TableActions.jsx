import React from 'react';
import { NavLink } from 'react-router-dom';
import './DataTable.css';

const TableActions = ({
  rowData,
  basePath = '',
  actionPath = '',
  showEditButton = true,
  showViewButton = true,
  showDeleteButton = false,
  editButtonDisabled = false,
  viewButtonDisabled = false,
  deleteButtonDisabled = false,
  onEdit,
  onView,
  onDelete,
  customActions = [],
}) => {
  const handleEdit = () => {
    if (onEdit) {
      onEdit(rowData);
    }
  };

  const handleView = () => {
    if (onView) {
      onView(rowData);
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(rowData);
    }
  };

  return (
    <div className="table-actions">
      {showEditButton && (
        <button
          onClick={handleEdit}
          disabled={editButtonDisabled}
          className="action-button edit-button"
          title="Edit"
        >
          ✏️
        </button>
      )}

      {showViewButton && (
        <button
          onClick={handleView}
          disabled={viewButtonDisabled}
          className="action-button view-button"
          title="View"
        >
          👁️
        </button>
      )}

      {showDeleteButton && (
        <button
          onClick={handleDelete}
          disabled={deleteButtonDisabled}
          className="action-button delete-button"
          title="Delete"
        >
          🗑️
        </button>
      )}

      {/* Custom actions */}
      {customActions.map((action, index) => (
        <button
          key={index}
          onClick={() => action.onClick(rowData)}
          disabled={action.disabled}
          className={`action-button ${action.className || ''}`}
          title={action.tooltip}
        >
          {action.icon}
        </button>
      ))}
    </div>
  );
};

export default TableActions;
