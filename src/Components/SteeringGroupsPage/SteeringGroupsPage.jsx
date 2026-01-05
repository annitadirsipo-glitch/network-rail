import React from "react";
import "./SteeringGroupsPage.css";

import QuickAccess from "./QuickAccess";
import StandardsTable from "./StandardsTable";
import SearchBar from "../SearchComponent/SearchBar";
import HeaderTitleComponent from "../FormComponents/HeaderTitleComponent/HeaderTitleComponent";
import styles from "./StandardsTable.module.css";
import { useUserCapabilities } from "../../auth.capabilities.js";

import { standardsTableData } from "./mockData";

export default function SteeringGroupsPage() {
  const [categories, setCategories] = React.useState(standardsTableData);
  const [highlightedTiles, setHighlightedTiles] = React.useState([]);
  const { hasAdminRights } = useUserCapabilities();

  const handleFavoriteToggle = React.useCallback((id) => {
    let becameFavorite = false;

    setCategories((prev) =>
      prev.map((row) => {
        if (row.id === id) {
          const nextFavorite = !row.favorite;
          becameFavorite = nextFavorite;
          return { ...row, favorite: nextFavorite };
        }
        return row;
      })
    );

    if (becameFavorite) {
      setHighlightedTiles((prev) =>
        prev.includes(id) ? prev : [...prev, id]
      );

      setTimeout(() => {
        setHighlightedTiles((prev) => prev.filter((tileId) => tileId !== id));
      }, 1200);
    }
  }, []);

  const favoriteTiles = React.useMemo(
    () =>
      categories
        .filter((row) => row.favorite)
        .map((row) => ({
          id: row.id,
          title: row.category,
          items: row.items,
          size: row.size ?? "N/A",
          gradient: row.gradient,
          slug: row.slug,
        })),
    [categories]
  );

  return (
    <div className="sgp-page">


      <div className="sgp-section">
        <h2 className="section-title">Quick Access</h2>


        <SearchBar />

        <QuickAccess tiles={favoriteTiles} highlightedIds={highlightedTiles} />
      </div>



      <div className="sgp-section">
        <div className={styles.sgpCategoriesHeader}>
          <HeaderTitleComponent title="Standards Categories" style={{ marginTop: "15px" }} />
          <div className={styles.headerActions}>
            {hasAdminRights && (
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                Create New Category Folder
              </button>
            )}
          </div>
        </div>
        <StandardsTable
          rows={categories}
          onToggleFavorite={handleFavoriteToggle}
        />
      </div>

    </div>
  );
}
