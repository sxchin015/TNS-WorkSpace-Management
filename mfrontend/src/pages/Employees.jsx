import { useMemo, useState } from "react";
import { Filter, Plus, Search, SlidersHorizontal, Users } from "lucide-react";
import EmployeeTable from "../components/employees/EmployeeTable";

export default function Employees({ employees, loading, onAdd, onEdit, onDelete, onView, globalSearch }) {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [role, setRole] = useState("All");

  const query = globalSearch || search;

  const departments = useMemo(() => [...new Set(employees.map((e) => e.department).filter(Boolean))].sort(), [employees]);
  const roles = useMemo(() => [...new Set(employees.map((e) => e.role).filter(Boolean))].sort(), [employees]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return employees.filter((e) => {
      const matchesText = !q || [e.name, e.email, e.role, e.department].some((value) => value?.toLowerCase().includes(q));
      const matchesDepartment = department === "All" || e.department === department;
      const matchesRole = role === "All" || e.role === role;
      return matchesText && matchesDepartment && matchesRole;
    });
  }, [employees, query, department, role]);

  return (
    <div className="page">
      <div className="page-hero">
        <div>
          <div className="eyebrow"><Users size={14} /> People directory</div>
          <h1>Employees</h1>
          <p>Manage TNS employee records with search, filters and actions.</p>
        </div>
        <button className="button primary" onClick={onAdd}><Plus size={17} /> Add employee</button>
      </div>

      <section className="panel">
        <div className="directory-toolbar">
          <div className="toolbar-title"><strong>{filtered.length}</strong><span>employees shown</span></div>
          <div className="filter-group">
            <div className="input-with-icon"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search directory..." /></div>
            <div className="select-wrap"><Filter size={15} /><select value={department} onChange={(e) => setDepartment(e.target.value)}><option>All</option>{departments.map((d) => <option key={d}>{d}</option>)}</select></div>
            <div className="select-wrap"><SlidersHorizontal size={15} /><select value={role} onChange={(e) => setRole(e.target.value)}><option>All</option>{roles.map((r) => <option key={r}>{r}</option>)}</select></div>
          </div>
        </div>
        <EmployeeTable employees={filtered} loading={loading} onEdit={onEdit} onDelete={onDelete} onView={onView} />
      </section>
    </div>
  );
}
