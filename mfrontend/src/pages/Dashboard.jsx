import { useMemo } from "react";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronRight,
  Clock3,
  Plus,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import StatCard from "../components/ui/StatCard";

export default function Dashboard({ employees, onAdd }) {
  const departments = useMemo(
    () => [...new Set(employees.map((e) => e.department).filter(Boolean))],
    [employees]
  );

  const roles = useMemo(
    () => [...new Set(employees.map((e) => e.role).filter(Boolean))],
    [employees]
  );

  const departmentStats = useMemo(() => {
    const counts = {};
    employees.forEach((e) => {
      if (e.department) counts[e.department] = (counts[e.department] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [employees]);

  const roleStats = useMemo(() => {
    const counts = {};
    employees.forEach((e) => {
      if (e.role) counts[e.role] = (counts[e.role] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [employees]);

  const recent = useMemo(
    () =>
      [...employees]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 6),
    [employees]
  );

  const maxDepartment = Math.max(
    ...departmentStats.map(([, count]) => count),
    1
  );

  return (
    <div className="page dashboard-page">
      <div className="page-hero dashboard-hero">
        <div>
          <div className="eyebrow">
            <Sparkles size={14} /> TNS Workforce overview
          </div>
          <h1>Good afternoon, Admin.</h1>
          <p>
            A complete view of your people, departments and workforce activity.
          </p>
        </div>

        <div className="hero-actions">
          <button className="button secondary">
            <CalendarDays size={16} /> Today
          </button>
          <button className="button primary" onClick={onAdd}>
            <Plus size={17} /> Add employee
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          label="Total employees"
          value={employees.length}
          caption="Registered workforce"
          icon={Users}
          theme="blue"
          trend="Live"
        />
        <StatCard
          label="Departments"
          value={departments.length}
          caption="Active business units"
          icon={Building2}
          theme="violet"
        />
        <StatCard
          label="Job roles"
          value={roles.length}
          caption="Unique positions"
          icon={BriefcaseBusiness}
          theme="amber"
        />
        <StatCard
          label="System health"
          value="100%"
          caption="API & database"
          icon={BarChart3}
          theme="emerald"
          trend="Healthy"
        />
      </div>

      <div className="dashboard-main-grid">
        <section className="panel workforce-panel">
          <div className="panel-header">
            <div>
              <h2>Workforce distribution</h2>
              <p>Employees across TNS departments</p>
            </div>
            <div className="panel-badge">Live data</div>
          </div>

          <div className="workforce-chart">
            <div className="chart-y">
              <span>{maxDepartment}</span>
              <span>{Math.ceil(maxDepartment * 0.75)}</span>
              <span>{Math.ceil(maxDepartment * 0.5)}</span>
              <span>{Math.ceil(maxDepartment * 0.25)}</span>
              <span>0</span>
            </div>

            <div className="chart-area">
              <div className="chart-grid-lines">
                <i /><i /><i /><i /><i />
              </div>

              {departmentStats.length ? (
                <div className="bar-chart">
                  {departmentStats.map(([name, count], index) => (
                    <div className="chart-column" key={name}>
                      <div className="column-value">{count}</div>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{
                          height: `${Math.max((count / maxDepartment) * 170, 12)}px`,
                        }}
                        transition={{
                          duration: 0.65,
                          delay: index * 0.06,
                          ease: "easeOut",
                        }}
                        className="column-bar"
                      />
                      <span>{name.length > 12 ? `${name.slice(0, 12)}…` : name}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="chart-empty">
                  <BarChart3 size={28} />
                  <span>Add employees to generate workforce insights.</span>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="panel activity-panel">
          <div className="panel-header">
            <div>
              <h2>Recent activity</h2>
              <p>Latest employee records</p>
            </div>
            <Clock3 size={17} className="subtle-icon" />
          </div>

          <div className="activity-list">
            {recent.length ? (
              recent.map((employee, index) => (
                <motion.div
                  className="activity-item"
                  key={employee._id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <div className="employee-avatar small">
                    {employee.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="activity-copy">
                    <strong>{employee.name}</strong>
                    <span>Added to {employee.department}</span>
                  </div>
                  <span className="activity-time">New</span>
                </motion.div>
              ))
            ) : (
              <div className="empty-inline">No activity yet.</div>
            )}
          </div>
        </section>
      </div>

      <div className="dashboard-bottom-grid">
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Department overview</h2>
              <p>Headcount by business unit</p>
            </div>
            <Building2 size={17} className="subtle-icon" />
          </div>

          <div className="department-overview">
            {departmentStats.length ? (
              departmentStats.map(([name, count]) => (
                <div className="department-row" key={name}>
                  <div className="department-row-title">
                    <span className="department-dot" />
                    <strong>{name}</strong>
                    <span>{count} employee{count !== 1 ? "s" : ""}</span>
                  </div>
                  <div className="mini-progress">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(count / maxDepartment) * 100}%` }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-inline">No department data available.</div>
            )}
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Top roles</h2>
              <p>Most represented positions</p>
            </div>
            <BriefcaseBusiness size={17} className="subtle-icon" />
          </div>

          <div className="role-overview">
            {roleStats.length ? (
              roleStats.map(([role, count], index) => (
                <div className="role-overview-row" key={role}>
                  <div className="role-rank">{index + 1}</div>
                  <div className="role-overview-copy">
                    <strong>{role}</strong>
                    <span>{count} employee{count !== 1 ? "s" : ""}</span>
                  </div>
                  <ChevronRight size={15} className="subtle-icon" />
                </div>
              ))
            ) : (
              <div className="empty-inline">No role data available.</div>
            )}
          </div>
        </section>

        <section className="panel quick-actions-panel">
          <div className="panel-header">
            <div>
              <h2>Quick actions</h2>
              <p>Common workforce tasks</p>
            </div>
          </div>

          <div className="quick-actions">
            <button onClick={onAdd} className="quick-action">
              <span className="quick-icon blue"><UserPlus size={18} /></span>
              <span><strong>Add employee</strong><small>Create a new profile</small></span>
              <ArrowUpRight size={16} />
            </button>
            <button className="quick-action">
              <span className="quick-icon violet"><BarChart3 size={18} /></span>
              <span><strong>View analytics</strong><small>Explore workforce metrics</small></span>
              <ArrowUpRight size={16} />
            </button>
            <button className="quick-action">
              <span className="quick-icon amber"><Building2 size={18} /></span>
              <span><strong>Departments</strong><small>Review business units</small></span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </section>
      </div>

      <div className="dashboard-footer-note">
        <div>
          <span className="status-dot" />
          <strong>TNS Workforce is operational</strong>
          <span>All data is synchronized with MongoDB.</span>
        </div>
        <span>Updated just now</span>
      </div>
    </div>
  );
}
