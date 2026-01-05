import React from "react";
import styles from "./StandardsCategoryHeader.module.css";
import searchIcon from "../../assets/icons/ic_sharp-search.svg";
import arrowIcon from "../../assets/images/Icon 24px.svg";
import { useUserCapabilities } from "../../auth.capabilities";

const StandardsCategoryHeader = () => {
  const { hasAdminRights } = useUserCapabilities();
  return (
    <section className={styles.content}>
      <nav className={styles.breadcrumb}>
        <a href="#">Steering Groups</a>
        <img src={arrowIcon} alt="arrow icon" />
        <a href="#">Category</a>
        <img src={arrowIcon} alt="arrow icon" />
        <span>Asset Information</span>
      </nav>
      <div className={styles.pageTitle}>
        <h3>Asset Information</h3>
        <a href="#" className={styles.btn}>
          <span>Subscribe</span>
        </a>
      </div>
      <div className={styles.searchSection}>
        <form className={styles.searchForm}>
          <div className={styles.searchInput}>
            <span className={styles.iconLeft}>
              <img src={searchIcon} alt="Search" />
            </span>
            <input type="text" placeholder="Search..." />
          </div>
        </form>
        {hasAdminRights && (
          <div className={styles.actionBtns}>
            <a href="#" className={styles.btnWithIcon}>
              {/* <img src={addIcon} alt="Create folder" /> */}
              <span>Add Standard</span>
            </a>
            <a href="#" className={styles.secBtnWithIcon}>
              {/* <img src={refNoIcon} alt="Add Reference Number" /> */}
              <span>Add Reference Number</span>
            </a>
            <a href="#" className={styles.secBtnWithIcon}>
              {/* <img src={viewIcon} alt="View All Reference Number" /> */}
              <span>View All Reference Number</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default StandardsCategoryHeader;
