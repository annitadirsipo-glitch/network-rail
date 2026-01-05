import React from "react";
import StandardsCategoryHeader from "./StandardsCategoryHeader";
import Sidebar from "../SideBar/SideBar";
import styles from "./StandardsCategoryView.module.css";
import StandardsTable from "./StandardsTable";
import { standardsCategoryRows } from "./standardsTableMock";
import { useParams } from "react-router-dom";
import { sidebarItems } from "../SideBar/SideBarData";

export default function StandardsCategoryView() {
  const toTitleCase = (str = "") =>
    str
      .split(/[\s-]+/)
      .filter(Boolean)
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(" ");

  const { categoryId } = useParams();
  const selectedSlug = (categoryId || "").toLowerCase();

  const rowsForSelection =
    selectedSlug && selectedSlug !== "undefined"
      ? standardsCategoryRows.filter((row) => {
          const rowSlug = row.slug?.toLowerCase();
          const rowCategory = row.category?.toLowerCase();
          return rowSlug === selectedSlug || rowCategory === selectedSlug;
        })
      : standardsCategoryRows;

  const matchedSidebarItem = sidebarItems.find(
    (item) => item.path.split("/").pop().toLowerCase() === selectedSlug
  );

  const activeCategoryName =
    rowsForSelection[0]?.category ||
    matchedSidebarItem?.label ||
    toTitleCase(selectedSlug) ||
    "Standards";
  const activeCategoryIcon = matchedSidebarItem?.icon;

  return (
    <div className={styles.standardsLayout}>
      <Sidebar />

      <div className={styles.standardsContent}>
        <StandardsCategoryHeader
          categoryName={activeCategoryName}
          categoryIcon={activeCategoryIcon}
        />

        <StandardsTable rows={rowsForSelection} />
      </div>
    </div>
  );
}
