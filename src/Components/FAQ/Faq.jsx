import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./Faq.module.css";
import FaqSideBar from "./FaqSideBar.jsx";
import FaqBody from "./FaqBody.jsx";
import FaqQandA, { faqSections } from "./FaqQandA";
import { useUserCapabilities } from "../../auth.capabilities.js";


 
const FaqComponent = () => {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const activeSection = (categoryId || "general").toLowerCase();
 const user = useUserCapabilities();
  console.log("FAQ User Capabilities:", user);


  useEffect(() => {
    if (!faqSections[activeSection]) {
      navigate("/faq/general", { replace: true });
    }
  }, [activeSection, navigate]);

  return (
    <div
      className={`${styles.faqWrapper} ${styles.faqContainer} ${styles.faqLayout}`}
    >
      <FaqSideBar className={styles.Faqleftcontent} />

      <div className={styles.faqMain}>
        <FaqBody className={styles.Faqrightcontent} activeSection={activeSection} />
        <FaqQandA activeSection={activeSection} />
      </div>
    </div>
  );
};

export default FaqComponent;
