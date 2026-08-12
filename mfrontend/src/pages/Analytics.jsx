import { BarChart3, TrendingUp, Users, Building2 } from "lucide-react";
import StatCard from "../components/ui/StatCard";

export default function Analytics({ employees }) {
  const departments = {};
  const roles = {};
  employees.forEach((e) => {
    departments[e.department] = (departments[e.department] || 0) + 1;
    roles[e.role] = (roles[e.role] || 0) + 1;
  });

  const deptRows = Object.entries(departments).sort((a,b) => b[1]-a[1]);
  const roleRows = Object.entries(roles).sort((a,b) => b[1]-a[1]).slice(0, 8);
  const maxDept = Math.max(...deptRows.map(([,v]) => v), 1);

  return (
    <div className="page">
      <div className="page-hero"><div><div className="eyebrow"><BarChart3 size={14} /> Workforce intelligence</div><h1>Analytics</h1><p>Live metrics calculated from your employee collection.</p></div></div>
      <div className="stats-grid three">
        <StatCard label="Workforce" value={employees.length} caption="Total employees" icon={Users} theme="blue" />
        <StatCard label="Departments" value={deptRows.length} caption="Unique departments" icon={Building2} theme="violet" />
        <StatCard label="Roles" value={Object.keys(roles).length} caption="Unique job roles" icon={TrendingUp} theme="emerald" />
      </div>
      <div className="dashboard-grid">
        <section className="panel"><div className="panel-header"><div><h2>Department size</h2><p>Employees by department</p></div></div><div className="bars">{deptRows.map(([name,count]) => <div className="bar-row" key={name}><div className="bar-label"><span>{name}</span><strong>{count}</strong></div><div className="bar-track"><div className="bar-fill" style={{width:`${count/maxDept*100}%`}} /></div></div>)}</div></section>
        <section className="panel"><div className="panel-header"><div><h2>Top roles</h2><p>Most represented positions</p></div></div><div className="role-list">{roleRows.map(([name,count]) => <div className="role-line" key={name}><span>{name}</span><strong>{count}</strong></div>)}</div></section>
      </div>
    </div>
  );
}
