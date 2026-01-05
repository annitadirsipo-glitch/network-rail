import React from "react";
import styles from "./RefDoc.module.css";
import linkIcon from "../../assets/images/link-icon.svg";

const RefDoc = () => {
  return (
    <section className={styles.referenceCard}>
      <div className={styles.section}>
        <span className={styles.titleRow}>
          <h5>Reference Documents</h5>
          <div>
            <a href="#" className={styles.linkButton}>
              <img src={linkIcon} alt="link document" />
              <span>Link Document</span>
            </a>
          </div>
        </span>
        <div className={styles.referenceList}>
          <a href="reference1.html" target="_blank" className={styles.referenceItem}>
            <p className={styles.referenceTitle}>Lorem ipsum dolor sit amet consectetur</p>
            <p className={styles.referenceCategory}>Building and Civils Engineering</p>
          </a>

          <a href="reference2.html" target="_blank" className={styles.referenceItem}>
            <p className={styles.referenceTitle}>Lorem ipsum dolor sit amet consectetur</p>
            <p className={styles.referenceCategory}>Building and Civils Engineering</p>
          </a>

          <a href="reference3.html" target="_blank" className={styles.referenceItem}>
            <p className={styles.referenceTitle}>Lorem ipsum dolor sit amet consectetur</p>
            <p className={styles.referenceCategory}>Building and Civils Engineering</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default RefDoc;
