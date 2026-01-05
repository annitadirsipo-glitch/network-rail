import React from "react";
import styles from "./DocVersionHistory.module.css";
import historyIcon from "../../assets/icons/challenges-icon.svg"; // Using a placeholder icon

const DocVersionHistory = () => {
    return (
        <>
            <div>
                <section className={styles.historyCard}>
                    <div className={styles.section}>
                        <span className={styles.titleRow}>
                            <h5>Version History</h5>
                        </span>
                        <div className={styles.tableContainer}>
                            <div className={styles.tableWrapper}>
                                <table className={styles.historyTable}>
                                    <thead>
                                        <tr>
                                            <th>Reference No.</th>
                                            <th>Title</th>
                                            <th>Status</th>
                                            <th>End Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>STD-001</td>
                                            <td><a href="#">Network Cabling Guidelines</a></td>
                                            <td>
                                                <span className={styles.historyStatus}>
                                                    <img src={historyIcon} alt="history" />
                                                    History
                                                </span>
                                            </td>
                                            <td>12/09/2024</td>
                                        </tr>
                                        <tr>
                                            <td>STD-002</td>
                                            <td><a href="#">Electrical Safety Standards</a></td>
                                            <td>
                                                <span className={styles.historyStatus}>
                                                    <img src={historyIcon} alt="history" />
                                                    History
                                                </span>
                                            </td>
                                            <td>25/11/2024</td>
                                        </tr>
                                        {/* Add more rows here */}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default DocVersionHistory;
