import { NavLink } from "react-router-dom";
import {
  BarChart3,
  Building2,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard },
  { label: "Employees", to: "/employees", icon: Users },
  { label: "Departments", to: "/departments", icon: Building2 },
  { label: "Analytics", to: "/analytics", icon: BarChart3 },
  { label: "Settings", to: "/settings", icon: Settings },
];

export default function Sidebar({ onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <motion.div whileHover={{ rotate: 6, scale: 1.05 }} className="brand-mark">
          <Building2 size={20} />
        </motion.div>
        <div>
          <div className="brand-title">TNS <span>Workforce</span></div>
          <div className="brand-subtitle">People operations</div>
        </div>
      </div>

      <div className="nav-section-title">Workspace</div>

      <nav className="nav-list">
        {items.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="system-card">
          <div className="status-line">
            <span className="status-dot pulse" />
            <span>System operational</span>
          </div>
          <p>Connected to TNS Workforce API</p>
        </div>
      </div>
    </aside>
  );
}
