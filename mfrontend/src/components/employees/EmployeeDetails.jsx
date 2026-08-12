import { Mail, BriefcaseBusiness, Building2, CalendarDays, Edit3, Trash2, UserRound } from "lucide-react";
import Modal from "../ui/Modal";

export default function EmployeeDetails({ employee, onClose, onEdit, onDelete }) {
  if (!employee) return null;
  const joined = employee.createdAt ? new Date(employee.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : "—";

  return (
    <Modal open={Boolean(employee)} onClose={onClose} title="Employee profile" subtitle="TNS workforce record" wide>
      <div className="profile-layout">
        <div className="profile-hero">
          <div className="profile-avatar">{employee.name?.charAt(0).toUpperCase()}</div>
          <h2>{employee.name}</h2>
          <p>{employee.role}</p>
          <span className="active-status"><i/> Active</span>
        </div>
        <div className="profile-details">
          <Detail icon={Mail} label="Email" value={employee.email} />
          <Detail icon={BriefcaseBusiness} label="Role" value={employee.role} />
          <Detail icon={Building2} label="Department" value={employee.department} />
          <Detail icon={CalendarDays} label="Joined" value={joined} />
        </div>
      </div>
      <div className="modal-actions">
        <button className="button danger" onClick={() => { onClose(); onDelete(employee); }}><Trash2 size={16}/> Delete</button>
        <button className="button primary" onClick={() => { onClose(); onEdit(employee); }}><Edit3 size={16}/> Edit employee</button>
      </div>
    </Modal>
  );
}

function Detail({ icon: Icon, label, value }) {
  return <div className="detail-row"><div className="detail-icon"><Icon size={17}/></div><div><span>{label}</span><strong>{value}</strong></div></div>;
}
