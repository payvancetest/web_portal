import React from 'react';
import { NavLink } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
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
        onEdit ? (
          <button
            onClick={handleEdit}
            disabled={editButtonDisabled}
            className="action-button edit-button"
            title="Edit"
          >
            <i className="bi bi-pencil"></i>
          </button>
        ) : (
          <NavLink
            to={`${basePath}/${actionPath}/edit`}
            className="action-button edit-button"
            title="Edit"
          >
            <i className="bi bi-pencil"></i>
          </NavLink>
        )
      )}

      {showViewButton && (
        onView ? (
          <button
            onClick={handleView}
            disabled={viewButtonDisabled}
            className="action-button view-button"
            title="View"
          >
            <i className="bi bi-eye"></i>
          </button>
        ) : (
          <NavLink
            to={`${basePath}/${actionPath}/view`}
            className="action-button view-button"
            title="View"
          >
            <i className="bi bi-eye"></i>
          </NavLink>
        )
      )}

      {showDeleteButton && (
        onDelete ? (
          <button
            onClick={handleDelete}
            disabled={deleteButtonDisabled}
            className="action-button delete-button"
            title="Delete"
          >
            <i className="bi bi-trash"></i>
          </button>
        ) : (
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this item?')) {
                // Handle delete navigation or API call
                console.log('Delete action for:', rowData);
              }
            }}
            disabled={deleteButtonDisabled}
            className="action-button delete-button"
            title="Delete"
          >
            <i className="bi bi-trash"></i>
          </button>
        )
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
