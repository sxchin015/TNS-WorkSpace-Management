import { Building2, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Departments({ employees }) {
  const groups = {};
  employees.forEach((employee) => {
    if (!groups[employee.department]) groups[employee.department] = [];
    groups[employee.department].push(employee);
  });

  return (
    <div className="page">
      <div className="page-hero"><div><div className="eyebrow"><Building2 size={14} /> Organization</div><h1>Departments</h1><p>Understand how the TNS workforce is distributed.</p></div></div>
      <div className="department-grid">
        {Object.entries(groups).map(([department, people], index) => (
          <motion.div key={department} className="department-card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .05 }}>
            <div className="department-icon"><Building2 size={19} /></div>
            <div><h3>{department}</h3><p><Users size={13} /> {people.length} employee{people.length !== 1 ? "s" : ""}</p></div>
            <div className="department-members">{people.slice(0, 5).map((p) => <span key={p._id}>{p.name.charAt(0).toUpperCase()}</span>)}</div>
          </motion.div>
        ))}
      </div>
      {!Object.keys(groups).length && <div className="empty-state panel"><div className="empty-icon"><Building2 size={24} /></div><h3>No departments yet</h3><p>Add employees to build your organization view.</p></div>}
    </div>
  );
}
