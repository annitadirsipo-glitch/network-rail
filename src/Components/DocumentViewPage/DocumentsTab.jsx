import React, { useState } from "react";
import styles from "./DocumentsTab.module.css";
import DocumentPreviewModal from "./DocumentPreviewModal";

import pdfIcon from "../../assets/images/pdf.svg";
import videoIcon from "../../assets/images/folder-icon.svg";
import viewIcon from "../../assets/images/show.svg";
import downloadIcon from "../../assets/images/download.svg";
import moreIcon from "../../assets/images/more.svg";
import uploadIcon from "../../assets/images/upload-icon.svg";
import { useUserCapabilities } from "../../auth.capabilities.js";

function handleDownload(fileUrl, fileName) {
  const link = document.createElement("a");
  link.href = fileUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

const getFileExtension = (fileName) => {
  return fileName.split('.').pop().toLowerCase();
};

export default function DocumentsTab({ attachments = [], openPopup }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  const { hasAdminRights } = useUserCapabilities();
  const showUploadButton = hasAdminRights === true;

  const handlePreview = (file) => {
    setPreviewFile(file);
    setIsModalOpen(true);
  };

  const getFileIcon = (fileName) => {
    const extension = getFileExtension(fileName);
    if (extension === 'pdf') {
      return pdfIcon;
    } else if (['mp4', 'webm', 'ogg'].includes(extension)) {
      return videoIcon;
    }
    return pdfIcon; // Default icon
  };

  return (
    <>
      <section className={styles['doc-widget-panel']} aria-labelledby="docWidget-title">
        <div className={styles['doc-widget-section']}>
          <h3 id="docWidget-title" className={styles['doc-widget-title']}>
            Documents
          </h3>

          {attachments.length > 0 && (
            <ul className={styles['doc-widget-list']}>
              {attachments.map((att) => (
                <li key={att.id || att.name} className={styles['doc-widget-item']}>
                  <img
                    src={getFileIcon(att.name)}
                    alt="File icon"
                    className={styles['doc-widget-file-icon']}
                  />

                  <div className={styles['doc-widget-info']}>
                    <p className={styles['doc-widget-file-name']}>{att.name}</p>
                    {att.size && (
                      <p className={styles['doc-widget-file-size']}>{att.size}</p>
                    )}
                  </div>

                  <div className={styles['doc-widget-actions']}>
                    <button
                      type="button"
                      className={styles['doc-widget-action-btn']}
                      onClick={() => handlePreview(att)}
                    >
                      <img src={viewIcon} alt="Preview document" />
                    </button>

                    <button
                      type="button"
                      className={styles['doc-widget-action-btn']}
                      onClick={() => handleDownload(att.file, att.name)}
                    >
                      <img src={downloadIcon} alt="Download document" />
                    </button>
                      {hasAdminRights && (
                    <button type="button" className={styles['doc-widget-action-btn']}>
                      <img src={moreIcon} alt="More actions" />
                    </button>
                      )}
                  </div>
                </li>
              ))}
            </ul>
          )}


          {showUploadButton && (
            <button
              type="button"
              className={styles['doc-widget-upload-btn']}
              onClick={openPopup}
            >
              <img src={uploadIcon} alt="" aria-hidden="true" />
              <span>Upload Attachment</span>
            </button>
          )}
        </div>
      </section>
      <DocumentPreviewModal
        isOpen={isModalOpen}
        file={previewFile}
        onClose={() => {
          setIsModalOpen(false);
          setPreviewFile(null);
        }}
      />
    </>
  );
}
