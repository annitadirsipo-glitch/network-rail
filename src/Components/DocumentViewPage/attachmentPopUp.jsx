import React from "react";
import styles from "./attachmentPopUp.module.css";
import pdfIcon from "../../assets/images/pdf.svg";
import viewIcon from "../../assets/images/show.svg";
import deleteIcon from "../../assets/images/Trash.svg";

const AttachmentPopup = ({ handleClose }) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.modalBox}>
        <h3 className={styles.modalTitle}>Upload File</h3>

        <div className={styles.uploadArea}>
          <p className={styles.uploadText}>Drag & Drop file here</p>
          <p className={styles.uploadBrowse}>
            or <span>Browse</span>
          </p>
        </div>

        <div className={styles.attachmentRow}>
          <div className={styles.attachmentInfo}>
            <img src={pdfIcon} className={styles.fileIcon} alt="PDF" />
            <div>
              <p className={styles.fileName}>Engineering_Specifications_2024.pdf</p>
              <p className={styles.fileSize}>2.1 MB</p>
            </div>
          </div>

          <div className={styles.attachmentActions}>
            <button>
              <img src={viewIcon} alt="View" />
            </button>
            <button>
              <img src={deleteIcon} alt="Delete" />
            </button>
          </div>
        </div>

        <div className={styles.modalActions}>
          <button className={styles.btnSecondary} onClick={handleClose}>
            Cancel
          </button>
          <button className={styles.btnPrimary}>Create</button>
        </div>
      </div>
    </div>
  );
};

export default AttachmentPopup;
