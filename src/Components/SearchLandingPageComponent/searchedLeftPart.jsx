import React, { useState } from "react";
import arrowIcon from "./../../assets/images/arrow-icon.svg";
import filterIcon from "./../../assets/icons/Filter-icon.svg";
import "./searchedPage.css";

function SearchedLeftPart() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div id="searchleft_part">
      <aside className="filters">
        {/* HEADER */}
        <div
          className="filter-header"
          onClick={() => setIsOpen(prev => !prev)}
        >
          <p className="filter-icon">
            <img src={filterIcon} alt="filter icon" />
            Filter by
          </p>

          <button
            className="clear-btn"
            onClick={(e) => e.stopPropagation()}
          >
            Clear
          </button>

          <img
            className={`arrowtoggle ${isOpen ? "open" : ""}`}
            src={arrowIcon}
            alt="toggle"
          />
        </div>

        {/* FILTER OPTIONS */}
        <div className={`filter-group ${isOpen ? "open" : ""}`}>
          <details>
            <summary className="filter-row">
              Category
              <img src={arrowIcon} alt="icon" />
            </summary>
            <label>
              <input type="checkbox" /> Category A
            </label>
            <br />
            <label>
              <input type="checkbox" /> Category B
            </label>
          </details>

          <details>
            <summary className="filter-row">
              Responsible Team
              <img src={arrowIcon} alt="icon" />
            </summary>
            <label>
              <input type="checkbox" /> Document
            </label>
            <br />
            <label>
              <input type="checkbox" /> Technical
            </label>
          </details>

          <details>
            <summary className="filter-row">
              Level
              <img src={arrowIcon} alt="icon" />
            </summary>
            <label>
              <input type="checkbox" /> Engineering
            </label>
          </details>

          <details>
            <summary className="filter-row">
              Document Type
              <img src={arrowIcon} alt="icon" />
            </summary>
            <label>
              <input type="checkbox" /> Active
            </label>
            <br />
            <label>
              <input type="checkbox" /> Archived
            </label>
          </details>

          <details>
            <summary className="filter-row">
              Status
              <img src={arrowIcon} alt="icon" />
            </summary>
            <label>
              <input type="checkbox" /> Active
            </label>
            <br />
            <label>
              <input type="checkbox" /> Archived
            </label>
          </details>

          <button className="apply-btn">Apply</button>
          <a className="clear-btn1 text-center mt-2">Clear</a>
        </div>
      </aside>
    </div>
  );
}

export default SearchedLeftPart;
