import React from "react";
import styles from "./modules.module.css";
import linkIcon from "../../assets/images/link-icon.svg";   // <-- FIXED

const Modules = () => {
  return (
    <section className={styles.module}>
      <div className={styles.section}>
        <div className={styles.moduleTitle}>
          <h5>Modules/Forms</h5>

          {/* <a href="#" className={styles.linkButton}>
            <img src={linkIcon} alt="" className={styles.linkIcon} />
            <span>Link Module</span>
          </a> */}
        </div>

        <div className={styles.modulesList}>
          <a
            href="module1.html"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.moduleItem}
          >
            <p className={styles.moduleName}>Lorem ipsum dolor sit amet consectetur</p>
            <p className={styles.moduleCategory}>Building and Civils Engineering</p>
          </a>

          <a
            href="module2.html"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.moduleItem}
          >
            <p className={styles.moduleName}>Lorem ipsum dolor sit amet consectetur</p>
            <p className={styles.moduleCategory}>Building and Civils Engineering</p>
          </a>

          <a
            href="module3.html"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.moduleItem}
          >
            <p className={styles.moduleName}>Lorem ipsum dolor sit amet consectetur</p>
            <p className={styles.moduleCategory}>Building and Civils Engineering</p>
          </a>
        </div>

        <button className={styles.moreBtn}>Read More</button>
      </div>
    </section>
  );
};

export default Modules;
