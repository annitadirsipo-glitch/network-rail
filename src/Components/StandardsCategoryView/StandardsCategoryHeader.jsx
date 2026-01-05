import React from "react";
import style from "./StandardsCategoryHeader.module.css";

import searchIcon from "../../assets/images/ic_sharp-search.svg";
import folderIcon from "../../assets/images/folder.svg";
import { useUserCapabilities } from "../../auth.capabilities.js";

export default function StandardsCategoryHeader({
  categoryName,
  categoryIcon,
}) {
  // Get user capabilities (may be null if provider not set yet)
  const user = useUserCapabilities() || {};

  const hasAdminRights = !!user.hasAdminRights;
  const showCreateFolderButton = hasAdminRights;

  return (
    <section className={style.content}>
      <nav className={style.breadcrumb}>
        <a href="/steering-groups">Steering Groups</a>
        <span className={style["breadcrumb-category"]}>
          {categoryIcon && (
            <img
              src={categoryIcon}
              alt={`${categoryName} icon`}
              className={style["breadcrumb-icon"]}
            />
          )}
          {categoryName}
        </span>
      </nav>

      <div className={style["page-title"]}>
        <h3>{categoryName}</h3>
        <button className={style.btn}>Subscribe</button>
      </div>

      <div className={style["search-section"]}>
        <form className={style["search-form"]}>
          <div className={style["search-input"]}>
            <span className={style["icon-left"]}>
              <img src={searchIcon} alt="Search" />
            </span>
            <input type="text" placeholder="Search for standard" />
          </div>
        </form>

        {showCreateFolderButton && (
          <button className={style["btn-with-icon"]}>
            <img src={folderIcon} alt="Create folder" />
            <span>Create Folder</span>
          </button>
        )}
      </div>
    </section>
  );
}
