import { NavLink } from "react-router-dom";
import "./SettingsSidebar.css";

function SettingsSidebar() {
  return (
    // Sidebar wrapper
    <aside className="settings-sidebar">
      
      {/* Sidebar title */}
      <h2 className="settings-title">Settings</h2>

      {/* Sidebar subtitle / helper text */}
      <p className="settings-subtitle">
        Customize you Preferences from here...
      </p>

      {/* Navigation links */}
      <nav className="settings-nav">

        {/* General settings link */}
        <NavLink
          to="/settings"
          end                                   /* Marks exact route as active */
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          General
        </NavLink>

        {/* Appearance settings link */}
        <NavLink
          to="/settings/appearance"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          Appearance
        </NavLink>

        {/* Notifications settings link */}
        <NavLink
          to="/settings/notifications"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          Notifications
        </NavLink>

      </nav>
    </aside>
  );
}

export default SettingsSidebar;
