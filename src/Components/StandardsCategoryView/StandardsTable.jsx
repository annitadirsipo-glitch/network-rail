import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./StandardsTable.module.css";
import { DocumentContext } from "../DocumentViewPage/DocumentContext";
import folderIcon from "../../assets/images/folder-icon.svg";
import unsubIcon from "../../assets/images/material-symbols_bookmark-outline-rounded.svg";
import subIcon from "../../assets/images/material-symbols_bookmark-rounded.svg";
import favIcon from "../../assets/images/favorite-icon.svg";
import favStrokeIcon from "../../assets/images/favorite-strock-icon.svg";
import filterIcon from "../../assets/images/Filter-icon.svg";

export default function StandardsTable({ rows: rowsProp }) {
  const documentCtx = useContext(DocumentContext);
  const documents = rowsProp ?? documentCtx?.documents ?? [];
  const navigate = useNavigate();

  const handleRowClick = (row) => {
    navigate(`/document/${row.id}`, { state: { document: row } });
  };

  return (
    <section className={styles.scvTable}>
      <div className={styles.tableActions}>
        <button className={styles.filterBtn}>
          <img src={filterIcon} alt="filter" />
          Filter
        </button>
      </div>
      
      
      <div className={styles.tableWrapper}>
        
        <table className={styles.categoriesTable}>
          <thead>
            <tr>
              <th></th>
              <th>Folder Name</th>
              <th>Items</th>
              <th>Size</th>
              <th>Subscribe</th>
              <th>Favorite</th>
            </tr>
          </thead>
          <tbody>
            {documents.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: "12px" }}>
                  No standards available for this category.
                </td>
              </tr>
            )}
            {documents.map((row) => (
              <tr key={row.id}>
                <td className={styles.iconBtn}>
                  <img src={folderIcon} alt="folder" />
                </td>
                <td>
                  <button
                    className={styles.categoryLink}
                    onClick={() => handleRowClick(row)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      color: "#004D71",
                      textDecoration: "underline",
                      cursor: "pointer",
                      fontWeight: 500,
                    }}
                  >
                    {row.name}
                  </button>
                </td>
                <td>{row.items}</td>
                <td>{row.size}</td>
                <td className={styles.iconBtn}>
                  <img
                    src={row.subscribed ? subIcon : unsubIcon}
                    alt="subscribe"
                  />
                </td>
                <td className={styles.iconBtn}>
                  <img
                    src={row.favorite ? favIcon : favStrokeIcon}
                    alt="favorite"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.paginationContainer}>
        <div className={styles.resultsControl}>
          Showing
          <select className={styles.resultsSelect}>
            <option>10</option>
            <option>20</option>
            <option>50</option>
          </select>
          of {documents.length} Results
        </div>
        <div className={styles.paginationControls}>
          <button className={styles.pageBtn} disabled>
            {"< Prev"}
          </button>
          <button className={`${styles.pageNumber} ${styles.pageNumberActive}`}>1</button>
          <button className={styles.pageNumber}>2</button>
          <button className={styles.pageNumber}>3</button>
          <button className={styles.pageBtn}>Next</button>
        </div>
        
      </div>
    </section>
  );
}
