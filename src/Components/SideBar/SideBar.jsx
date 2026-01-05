// SideBar.jsx
import React, { useState } from "react";
import "./Sidebar.css";
import { sidebarItems } from "./SideBarData";
import closeIcon from "../../assets/images/flowbite_close-sidebar-outline.svg";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`side-menu ${collapsed ? "is-collapsed" : ""}`}
      aria-label="Standards navigation"
    >
      <div className="slide-title">
        <span className="title-text">Standards</span>

        {/* collapse/expand toggle */}
        <button
          type="button"
          className="collapse-btn"
          aria-label={collapsed ? "Expand menu" : "Collapse menu"}
          aria-expanded={!collapsed}
          onClick={() => setCollapsed(v => !v)}
        >
          <img src={closeIcon} alt="Collapse menu" />
        </button>
      </div>

      {sidebarItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end
          className={({ isActive }) => `menu-item${isActive ? " active" : ""}`}
          title={collapsed ? item.label : undefined}   // native tooltip when collapsed
        >
          <img src={item.icon} alt={item.label} className="icon" aria-hidden="true" />
          <span className="label">{item.label}</span>
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;
