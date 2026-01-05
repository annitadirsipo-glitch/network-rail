import React from "react";
import styles from "./DocumentHeader.module.css";
import favIcon from "../../assets/images/favorite-icon.svg";
import favStrokeIcon from "../../assets/images/favorite-strock-icon.svg";
import editIcon from "../../assets/images/Edit.svg";
import deleteIcon from "../../assets/images/Trash.svg";
import { useUserCapabilities } from "../../auth.capabilities.js";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "refdoc", label: "Reference Documents" },
  { id: "variations", label: "Variations" },
  { id: "history", label: "Version History" },
];

export default function DocumentHeader(

  {
  
  documentData,
  isFav,
  onToggleFavourite,
  activeTab,
  onTabChange,
}) {
  const { hasAdminRights } = useUserCapabilities();
  const showButton = hasAdminRights === true;

  if (!documentData) return null;

  return (
    <section className={styles.documentHeaderPanel}>
      <div className={styles.documentActions}>
        <button
          className={styles.actionBtn}
          title="Add to favourites"
          onClick={onToggleFavourite}
        >
          <img
            src={isFav ? favIcon : favStrokeIcon}
            alt="Favourite toggle"
            width={18}
            height={18}
          />
        </button>
        {hasAdminRights && (
        <button className={styles.actionBtn} title="Edit document">
          <img src={editIcon} alt="Edit" width={18} height={18} />
        </button>)}

        {hasAdminRights && (
        <button className={styles.actionBtn} title="Delete document">
          <img src={deleteIcon} alt="Delete" width={18} height={18} />
        </button>)}
      </div>

      <div className={styles.documentContent}>
        <div className={styles.refRow}>
          <span className={styles.refLabel}>Ref. No:</span>
          <span className={styles.refValue}>{documentData.reference ?? "N/A"}</span>
        </div>

        <h1 className={styles.documentTitle}>{documentData.name}</h1>

        <div className={styles.metaRow}>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Publication Date</span>
            <span className={styles.metricValue}>{documentData.publicationDate}</span>
          </div>

          <div className={styles.metric}>
            <span className={styles.metricLabel}>Compliance Date</span>
            <span className={styles.metricValue}>{documentData.complianceDate}</span>
          </div>

          <div className={styles.badges}>
            <div className={`${styles.badge} ${styles.badgeCurrent}`}>
              <span className={styles.dot} />
              Current
            </div>
            <div className={`${styles.badge} ${styles.badgePreview}`}>
              <span className={styles.dot} />
              Preview
            </div>
          </div>
        </div>

        <div className={styles.tabBar}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${
                activeTab === tab.id ? styles.tabActive : ""
              }`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
