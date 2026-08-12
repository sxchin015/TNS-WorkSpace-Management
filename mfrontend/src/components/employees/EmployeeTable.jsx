import { AnimatePresence, motion } from "framer-motion";
import { Edit3, Mail, MoreHorizontal, Trash2, UserRound } from "lucide-react";

export default function EmployeeTable({ employees, loading, onEdit, onDelete, onView }) {
  if (loading) {
    return (
      <div className="skeleton-list">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="skeleton-row" key={index}>
            <span /><span /><span /><span />
          </div>
        ))}
      </div>
    );
  }

  if (!employees.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><UserRound size={24} /></div>
        <h3>No employees found</h3>
        <p>Try changing your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Role</th>
            <th>Department</th>
            <th>Status</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          <AnimatePresence mode="popLayout">
            {employees.map((employee, index) => (
              <motion.tr
                layout
                key={employee._id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ delay: index * 0.025 }}
              >
                <td>
                  <button className="employee-cell" onClick={() => onView(employee)}>
                    <div className="employee-avatar">{employee.name?.charAt(0).toUpperCase()}</div>
                    <div className="employee-copy">
                      <strong>{employee.name}</strong>
                      <span><Mail size={12} />{employee.email}</span>
                    </div>
                  </button>
                </td>
                <td><span className="role-pill">{employee.role}</span></td>
                <td className="muted-cell">{employee.department}</td>
                <td><span className="active-status"><i /> Active</span></td>
                <td>
                  <div className="row-actions">
                    <button onClick={() => onEdit(employee)} title="Edit"><Edit3 size={15} /></button>
                    <button className="danger-action" onClick={() => onDelete(employee)} title="Delete"><Trash2 size={15} /></button>
                    <button title="More"><MoreHorizontal size={16} /></button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}
