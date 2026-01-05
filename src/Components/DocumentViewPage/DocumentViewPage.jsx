import React from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import styles from "./DocumentViewPage.module.css";
import Synopsis from "./Synopsis";
import Modules from "./modules";
import DocumentsTab from "./DocumentsTab";
import OwnerTab from "./OwnerTab";
import RefDoc from "./RefDoc";
import DocumentVariations from "./documentVariations";
import DocVersionHistory from "./DocVersionHistory";
import TagsWidget from "./TagsWidget";
import DocumentHeader from "./DocumentHeader";
import AttachmentPopup from "./attachmentPopUp";

export default function DocumentViewPage() {
  const location = useLocation();
  const { id } = useParams();
  const documentData = location.state?.document;
  const [isFav, setIsFav] = React.useState(!!documentData?.favorite);
  const [activeTab, setActiveTab] = React.useState("overview");
  const [isPopupOpen, setIsPopupOpen] = React.useState(false); 

  const categorySlug =
    documentData?.slug ||
    (documentData?.category
      ? documentData.category
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "")
      : "");

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  if (!documentData) {
    return <p style={{ padding: "2rem" }}>No document data found for ID {id}</p>;
  }

  return (
    <div className={styles.documentPage}>
      {isPopupOpen && <AttachmentPopup handleClose={closePopup} />}
      <div className={styles.documentInner}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/steering-groups">Steering Groups</Link>
          <span className={styles.breadcrumbArrow}>&rsaquo;</span>
          {categorySlug ? (
            <Link to={`/category/${categorySlug}`}>
              {documentData?.category || "Category"}
            </Link>
          ) : (
            <span className={styles.breadcrumbCurrent}>
              {documentData?.category || "Category"}
            </span>
          )}
          <span className={styles.breadcrumbArrow}>&rsaquo;</span>
          <span className={styles.breadcrumbCurrent}>{documentData.name}</span>
        </nav>

        <DocumentHeader
          documentData={documentData}
          isFav={isFav}
          onToggleFavourite={() => setIsFav((v) => !v)}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <div className={styles.documentBody}>
          {activeTab === "overview" && (
            <>
              <div className={styles.documentMain}>
                <Synopsis data={documentData} />
                <Modules />
              </div>
              <aside className={styles.documentSidebar}>
                <DocumentsTab attachments={documentData.attachments} openPopup={openPopup} />
                <OwnerTab />
                <TagsWidget />
              </aside>
            </>
          )}

          {activeTab === "refdoc" && (
            <>
              <div className={styles.documentMain}>
                <RefDoc />
              </div>
              <aside className={styles.documentSidebar}>
                <OwnerTab />
                <TagsWidget />
              </aside>
            </>
          )}

          {activeTab === "variations" && (
            <>
              <div className={styles.documentMain}>
                <DocumentVariations />
              </div>
              <aside className={styles.documentSidebar}>
                <OwnerTab />
                <TagsWidget />
              </aside>
            </>
          )}

          {activeTab === "history" && (
            <>
              <div className={styles.documentMain}>
                <DocVersionHistory />
              </div>
              <aside className={styles.documentSidebar}>
                <OwnerTab />
                <TagsWidget />
              </aside>
            </>
          )}
        </div>
      </div>
    </div>
  );
}



