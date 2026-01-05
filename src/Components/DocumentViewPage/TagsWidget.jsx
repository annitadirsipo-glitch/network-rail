import React from "react";
import styles from "./TagsWidget.module.css";

const tags = [
  "#Civils Engineer",
  "#Composite Steel",
  "#Building",
  "#concrete structures",
  "#BS",
  "#Chief Building",
  "#1994",
];

const TagsWidget = () => {
  return (
    <section className={styles.tagsCard}>
      <div className={styles.section}>
        <span className={styles.widgetTitle}>
          <h5>Tags</h5>
        </span>
        <div className={styles.widgetGrid}>
          {tags.map((tag) => (
            <div className={styles.tagItem} key={tag}>
              <p className={styles.tagTitle}>{tag}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TagsWidget;

