import React from "react";
import styles from "./StandardsCategorySideMenu.module.css";
import closeIcon from "../../assets/icons/flowbite_close-sidebar-outline.svg";
import buildingsIcon from "../../assets/images/Buildings.svg";
import addendumsIcon from "../../assets/images/Addendums.svg";
import emergencyIcon from "../../assets/images/Emergency.svg";
import inspectionIcon from "../../assets/images/Inspection.svg";
import assetDataIcon from "../../assets/images/Asset Data.svg";

const StandardsCategorySideMenu = () => {
  return (
    <nav className={styles.sideMenu}>
      <div className={styles.slideTitle}>
        <p>Navigate to</p>
        <img src={closeIcon} alt="menu icon" />
      </div>
      <div className={`${styles.menuItem} ${styles.active}`}>
        <img src={buildingsIcon} alt="General icon" />
        <span>Buildings and Civils Engineering</span>
      </div>

      <div className={styles.menuItem}>
        <img src={addendumsIcon} alt="Addendums icon" />
        <span>Addendums</span>
      </div>

      <div className={styles.menuItem}>
        <img src={emergencyIcon} alt="Emergency Changes icon" />
        <span>Emergency Changes</span>
      </div>

      <div className={styles.menuItem}>
        <img src={inspectionIcon} alt="Inspection (SIN) icon" />
        <span>Special Inspection Notices (SIN)</span>
      </div>

      <div className={styles.menuItem}>
        <img src={assetDataIcon} alt="assets icon" />
        <span>Asset Data Governance</span>
      </div>
    </nav>
  );
};

export default StandardsCategorySideMenu;
