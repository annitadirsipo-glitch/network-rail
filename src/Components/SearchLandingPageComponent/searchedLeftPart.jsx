import React from "react";
import arrowIcon from "./../../assets/images/arrow-icon.svg";
import filterIcon from "./../../assets/icons/Filter-icon.svg";
import "./searchedPage.css";
function searchedLeftPart() {
  return (
    <div id="searchleft_part">
      <aside className="filters">
        <div className="filter-header">
          <p className="filter-icon">
            {" "}
            <img src={filterIcon} alt="filter icon" />
            Filter by
          </p>
          <button className="clear-btn">Clear</button>
          <img className="arrowtoggle" src={arrowIcon} />
        </div>
        <div className="filter-group">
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
              level
              <img src={arrowIcon} alt="icon" />
            </summary>
            <label>
              <input type="checkbox" /> Engineering
            </label>
          </details>
          <details>
            <summary className="filter-row">
              {" "}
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
          <details>
            <summary className="filter-row">
              {" "}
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

          <button className="apply-btn">Apply</button>
          <a className="clear-btn1 text-center mt-2" src="#">
            Clear
          </a>
        </div>
      </aside>
    </div>
  );
}

export default searchedLeftPart;
