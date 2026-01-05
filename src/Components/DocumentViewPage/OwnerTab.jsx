import React from "react";
import styles from "./OwnerTab.module.css";
import profilePic from "../../assets/images/img.jpg";

const OwnerTab = () => {
  return (
    <section className={styles.standardOwner}>
      <div className={styles.section}>
        <span className={styles.widgetTitle}>
          <h5>Standard Owner</h5>
        </span>
        <div className={styles.ownerCard}>
          <img
            src={profilePic}
            alt="Profile picture of Nancy Martino"
            className={styles.ownerAvatar}
          />
          <div className={styles.ownerInfo}>
            <p className={styles.ownerName}>Nancy Martino</p>
            <p className={styles.ownerRole}>
              Engineer <span className={styles.divider}>|</span> Responsible Team
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OwnerTab;
