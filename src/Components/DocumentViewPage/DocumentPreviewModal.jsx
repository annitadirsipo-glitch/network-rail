import React from "react";
import styles from "./DocumentPreviewModal.module.css";

const getFileExtension = (fileName) => {
  if (!fileName) return '';
  return fileName.split('.').pop().toLowerCase();
};

export default function DocumentPreviewModal({ file, onClose, isOpen }) {
  if (!isOpen || !file) {
    return null;
  }

  const extension = getFileExtension(file.name);

  return (
    <div className={styles['modal-overlay']} onClick={onClose}>
      <div className={styles['modal-content']} onClick={(e) => e.stopPropagation()}>
        <div className={styles['modal-header']}>
          <button className={styles['modal-close-button']} onClick={onClose}>
            &times;
          </button>
        </div>
        <div className={styles['modal-body']}>
          {['mp4', 'webm', 'ogg'].includes(extension) ? (
            <video src={file.file} controls width="100%" height="auto"></video>
          ) : (
            <iframe
              src={file.file}
              title="Document Preview"
              width="100%"
              height="100%"
            ></iframe>
          )}
        </div>
      </div>
    </div>
  );
}
