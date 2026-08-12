import { motion } from "framer-motion";

const themes = {
  blue: "blue",
  violet: "violet",
  amber: "amber",
  emerald: "emerald",
};

export default function StatCard({ label, value, caption, icon: Icon, theme = "blue", trend }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`stat-card ${themes[theme] || "blue"}`}
    >
      <div className="stat-top">
        <div>
          <span className="stat-label">{label}</span>
          <motion.div
            key={String(value)}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="stat-value"
          >
            {value}
          </motion.div>
        </div>
        <div className="stat-icon"><Icon size={19} /></div>
      </div>
      <div className="stat-bottom">
        <span>{caption}</span>
        {trend && <span className="stat-trend">{trend}</span>}
      </div>
    </motion.div>
  );
}
