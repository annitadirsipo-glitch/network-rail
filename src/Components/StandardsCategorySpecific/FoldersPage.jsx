import React from "react";
import styles from "./FoldersPage.module.css";
import StandardsCategoryHeader from "./StandardsCategoryHeader";
import StandardsCategoryTable from "./StandardsCategoryTable";
import Sidebar from "../SideBar/SideBar";

const FoldersPage = () => {
  return (
    <div className={styles.foldersPage}>
      <Sidebar />
      <main className={styles.mainContent}>
        <StandardsCategoryHeader />
        <StandardsCategoryTable />
      </main>
    </div>
  );
};

export default FoldersPage;
