import React from "react";
import styles from "./Synopsis.module.css";

export default function Synopsis({ data }) {
  if (!data) return null;

  return (
    <section className={styles.synopsis}>
      <div className={styles.section}>

        <span className={styles.synTitle}>
          <h5>Synopsis</h5>
        </span>

        <p className={styles.synDescription}>
          {data.docDesc || "N/A"}
        </p>

        <div className={styles.moreInfo}>
          <span className={styles.sectionInfo}>
            <p className={styles.sectionTitle}>Category:</p>
            <p>{data.category || "N/A"}</p>
          </span>

          <span className={styles.sectionInfo}>
            <p className={styles.sectionTitle}>Document Type:</p>
            <p>{data.documentType || "N/A"}</p>
          </span>

          <span className={styles.sectionInfo}>
            <p className={styles.sectionTitle}>Issue:</p>
            <p>{data.issue || "N/A"}</p>
          </span>

          <span className={styles.sectionInfo}>
            <p className={styles.sectionTitle}>Level:</p>
            <p>{data.level || "N/A"}</p>
          </span>

          <span className={styles.sectionInfo}>
            <p className={styles.sectionTitle}>Next Review Date:</p>
            <p>{data.nextReviewDate || "N/A"}</p>
          </span>
        </div>

        <span className={styles.synTitle}>
          <h5>Context &amp; Details</h5>
        </span>

        <div className={styles.moreInfo}>
          <span className={styles.sectionInfo}>
            <p className={styles.sectionTitle}>Applicability:</p>
            <p>{data.applicability || "N/A"}</p>
          </span>

          <span className={styles.sectionInfo}>
            <p className={styles.sectionTitle}>Compliance Impact:</p>
            <p>{data.complianceImpact || "N/A"}</p>
          </span>

          <span className={styles.sectionInfo}>
            <p className={styles.sectionTitle}>Summary of changes:</p>
            <p>{data.summaryOfChanges || "N/A"}</p>
          </span>
        </div>

        <div>
          <button className={styles.moreBtn}>Read More</button>
        </div>

      </div>
    </section>
  );
}
