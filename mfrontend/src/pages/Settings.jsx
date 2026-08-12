import { Settings as SettingsIcon, ShieldCheck } from "lucide-react";

export default function Settings() {
  return (
    <div className="page">
      <div className="page-hero"><div><div className="eyebrow"><SettingsIcon size={14} /> Administration</div><h1>Settings</h1><p>Application configuration and platform information.</p></div></div>
      <div className="settings-grid">
        <section className="panel setting-card"><div className="setting-icon"><ShieldCheck size={20}/></div><div><h2>Platform status</h2><p>TNS Workforce is configured for local development with a MongoDB-backed REST API.</p></div><span className="active-status"><i/> Operational</span></section>
        <section className="panel setting-card"><div><h2>Architecture</h2><p>React + Vite frontend, Express REST API, Mongoose data layer and MongoDB persistence.</p></div></section>
      </div>
    </div>
  );
}
