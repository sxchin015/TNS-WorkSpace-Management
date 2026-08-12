import { Bell, Menu, Search } from "lucide-react";

export default function Topbar({ onMenu, search, onSearch }) {
  return (
    <header className="topbar">
      <button className="mobile-menu" onClick={onMenu} aria-label="Open navigation">
        <Menu size={20} />
      </button>

      <div className="global-search">
        <Search size={17} />
        <input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search employees..."
        />
        <span className="search-key">/</span>
      </div>

      <div className="topbar-actions">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>
        <div className="divider" />
        <div className="profile">
          <div className="avatar">A</div>
          <div className="profile-copy">
            <strong>Admin</strong>
            <span>TNS Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}
