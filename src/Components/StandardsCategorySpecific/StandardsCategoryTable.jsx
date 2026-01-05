import React from "react";
import styles from "./StandardsCategoryTable.module.css";
import filterIcon from "../../assets/images/Filter-icon.svg";
import currentIcon from "../../assets/icons/current-icon.svg";
import historyIcon from "../../assets/icons/history-icon.svg";

const StandardsCategoryTable = () => {
  return (
    <section className={styles.recentlyAddedStandards}>
      <div className={styles.container}>
        <div className={styles.categoriesTableContainer}>
          <div className={styles.tableHeader}>
            <p className={styles.countText}>10 Standards</p>
            <button className={styles.filterBtn}>
              <img
                src={filterIcon}
                alt="Filter Icon"
                className={styles.filterIcon}
              />
              Filter
            </button>
          </div>
          <div className={styles.tableWrapper}>
            <table className={styles.categoriesTable}>
              <thead>
                <tr>
                  <th>Reference No.</th>
                  <th>Standard Title</th>
                  <th>Status</th>
                  <th>Publication Date</th>
                  <th>Compliance Date</th>
                  <th>Preview/New</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>12/725/9mn120345p1995</td>
                  <td>
                    <a href="#" className={styles.categoryLink}>
                      Lorem ipsum dolor sit amet consectetur Co...
                    </a>
                  </td>
                  <td>
                    <span className={styles.status}>
                      <img src={currentIcon} alt="current" />
                      Current
                    </span>
                  </td>
                  <td className={styles.date}>20/06/2025</td>
                  <td className={styles.date}>30/7/2025</td>
                  <td className={styles.statusCell}>
                    <div className={`${styles.statusTag} ${styles.preview}`}>
                      <span className={styles.statusDot}></span>
                      <span>Preview</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td>12/725/9mn120345p1992</td>
                  <td>
                    <a href="#" className={styles.categoryLink}>
                      Lorem ipsum dolor sit amet consectetur Co...
                    </a>
                  </td>
                  <td>
                    <span className={styles.status}>
                      <img src={historyIcon} alt="history" />
                      History
                    </span>
                  </td>
                  <td className={styles.date}>20/06/2025</td>
                  <td className={styles.date}>30/7/2025</td>
                  <td className={styles.statusCell}>
                    <div className={`${styles.statusTag} ${styles.new}`}>
                      <span className={styles.statusDot}></span>
                      <span>New</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className={styles.paginationContainer}>
            <div className={styles.resultsControl}>
              <label htmlFor="results-count">Showing:</label>
              <select id="results-count" className={styles.resultsSelect}>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="30">30</option>
              </select>
              <label htmlFor="results-count">of 24 result</label>
            </div>

            <div className={styles.paginationControls}>
              <button className={`${styles.pageBtn} ${styles.prev}`} disabled>
                Prev
              </button>
              <button className={`${styles.pageNumber} ${styles.active}`}>
                1
              </button>
              <button className={styles.pageNumber}>2</button>
              <button className={`${styles.pageBtn} ${styles.next}`}>
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StandardsCategoryTable;
