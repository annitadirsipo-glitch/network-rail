import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import styles from "./FaqSideBar.module.css";

import { faqSidebarItems } from "./FaqSideBarData";

const FaqSideBar = ({ className = "" }) => {
  const location = useLocation();

  return (
    <aside
      className={`${styles.sidebar} ${className}`.trim()}
      aria-label="FAQ navigation"
    >
      

      <nav className={styles.menu}>
        {faqSidebarItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) => {
              const matchIndex =
                item.indexPath && location.pathname === item.indexPath;
              const active = isActive || matchIndex;
              return active ? `${styles.item} ${styles.active}` : styles.item;
            }}
          >
            <img src={item.icon} className={styles.icon} alt="" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default FaqSideBar;
