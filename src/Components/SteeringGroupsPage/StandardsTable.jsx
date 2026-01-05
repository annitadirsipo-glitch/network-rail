import styles from "./StandardsTable.module.css";
import { useNavigate } from "react-router-dom";

import liveIcon from "../../assets/images/fluent_live-20-filled.svg";
import checkIcon from "../../assets/images/check-icon.svg";
import crossIcon from "../../assets/images/x-icon.svg";
import favFilled from "../../assets/images/favorite-icon.svg";
import favOutline from "../../assets/images/favorite-strock-icon.svg";
import subFilled from "../../assets/images/material-symbols_bookmark-rounded.svg";
import subOutline from "../../assets/images/material-symbols_bookmark-outline-rounded.svg";
import filterIcon from "../../assets/images/Filter-icon.svg";

export default function StandardsTable({ rows = [], onToggleFavorite }) {
  const navigate = useNavigate();

  const handleClick = (row) => {
    if (row.slug) {
      navigate(`/category/${row.slug}`);
    }
  };

  const statusMap = {
    live: {
      text: "Live",
      className: `${styles.pill} ${styles.pillLive}`,
      icon: liveIcon,
    },
    draft: {
      text: "Draft",
      className: `${styles.pill} ${styles.pillAmber}`,
      icon: liveIcon,
    },
    archived: {
      text: "Archived",
      className: `${styles.pill} ${styles.pillGrey}`,
      icon: liveIcon,
    },
    upcoming: {
      text: "Upcoming",
      className: `${styles.pill} ${styles.pillBlue}`,
      icon: liveIcon,
    },
  };

  return (
    <section className={styles.sgpCategoriesSection}>
      <div className={styles.sgpCategoriesHeader}>
        <div className={styles.headerActions}>
         
          <button type="button" className={`${styles.btn} ${styles.btnOutline}`}>
            <img src={filterIcon} alt="Filter" className={styles.btnIcon} />
            Filter
          </button>
        </div>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.categoriesTable}>
          <thead>
            <tr>
              <th>Category</th>
              <th>Items</th>
              <th>Status</th>
              <th>Restricted</th>
              <th>Subscribe</th>
              <th>Favorite</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => {
              const status = statusMap[row.status] ?? statusMap.live;

              return (
                <tr
                  key={row.id}
                  className={styles.rowClick}
                  onClick={() => handleClick(row)}
                >
                  <td className={styles.colCategory}>{row.category}</td>

                  <td className={styles.colItems}>{row.items}</td>

                  <td className={styles.colStatus}>
                    <span className={status.className}>
                      <img src={status.icon} alt={status.text} />
                      {status.text}
                    </span>
                  </td>

                  <td className={styles.colRestricted}>
                    {row.restricted ? (
                      <span className={`${styles.pill} ${styles.pillTrue}`}>
                        <img src={checkIcon} alt="True" />
                        True
                      </span>
                    ) : (
                      <span className={`${styles.pill} ${styles.pillRed}`}>
                        <img src={crossIcon} alt="False" />
                        False
                      </span>
                    )}
                  </td>

                  <td className={styles.colSubscribe}>
                    <button
                      type="button"
                      className={styles.iconButton}
                      aria-label="Subscribe (placeholder)"
                    >
                      <img
                        src={row.subscribe ? subFilled : subOutline}
                        alt="Subscribe"
                      />
                    </button>
                  </td>

                  <td className={styles.colFavorite}>
                    <button
                      type="button"
                      className={styles.iconButton}
                      aria-label={
                        row.favorite
                          ? "Remove from favourites"
                          : "Add to favourites"
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite?.(row.id);
                      }}
                    >
                      <img
                        src={row.favorite ? favFilled : favOutline}
                        alt="Favorite"
                      />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className={styles.sgpPaginationContainer}>
        <button className={styles.sgpPgBtn} disabled>
          {"<"} Prev
        </button>
        <div className={styles.sgpPgPages}>
          <button
            className={`${styles.sgpPgPage} ${styles.sgpPgPageActive}`}
            aria-current="page"
          >
            1
          </button>
          <button className={styles.sgpPgPage}>2</button>
          <button className={styles.sgpPgPage}>3</button>
        </div>
        <button className={styles.sgpPgBtn} disabled>
          Next {">"}
        </button>
      </div>
    </section>
  );
}
