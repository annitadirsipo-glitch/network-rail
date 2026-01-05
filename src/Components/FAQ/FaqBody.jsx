import React from "react";
import styles from "./FaqBody.module.css";
import GeneralIcon from "../../assets/images/General-gray.svg";
import QuestionIcon from "../../assets/images/Question icon.svg";
import { faqSidebarItems } from "./FaqSideBarData";
import { useUserCapabilities } from "../../auth.capabilities.js";

const FaqBody = ({ className = "", activeSection = "general" }) => {
  const { hasAdminRights } = useUserCapabilities();   // ⬅ get admin flag

  const normalized = (activeSection || "").toLowerCase();
  const activeItem =
    faqSidebarItems.find((item) =>
      item.path.toLowerCase().endsWith(`/${normalized}`)
    ) ||
    faqSidebarItems.find(
      (item) => item.label.toLowerCase() === normalized
    ) ||
    faqSidebarItems[0];

  const sectionIcon = activeItem?.icon || GeneralIcon;
  const sectionLabel = activeItem?.label || "General";

  // Only admins can see the button
  const showAskQuestionButton = hasAdminRights === true;

  return (
    <section className={`${styles.faqBody__content} ${className}`.trim()}>
      <h3 className={`${styles.faqBody__heading} mb-3`}>
        Frequently asked Questions
      </h3>
      <p className={styles.faqBody__note}>Your Questions Answers Here</p>

      <div className={styles.faqBody__titleSection}>
        <div className={styles.faqBody__title}>
          <img
            src={sectionIcon}
            alt={`${sectionLabel} icon`}
            className={styles.faqBody__titleIcon}
          />
          <span>{sectionLabel} Questions</span>
        </div>

        {showAskQuestionButton && (
          <a href="#" className={styles.faqBody__btnWithIcon}>
            <img src={QuestionIcon} alt="Ask Question" />
            <span>Ask Question</span>
          </a>
        )}
      </div>
    </section>
  );
};

export default FaqBody;
