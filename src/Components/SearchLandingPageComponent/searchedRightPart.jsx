import React from 'react'
import searchIcon from "./../../assets/icons/ic_sharp-search.svg";
import addendumsIcon from "./../../assets/icons/Addendums-icon.svg";
import emergencyIcon from "./../../assets/icons/Emergency-icon.svg";
import sinIcon from "./../../assets/icons/SIN-icon.svg";


function searchedRightPart() {
  return (
    <div>
        <aside className="aside">
            <div className="related-suggestions">
              <h3>Related Search Terms</h3>
              <div className="suggestions-list">
                <a href="#"><img src={searchIcon} alt="" />Risk Management Frameworks</a>
                <a href="#"><img src={searchIcon} alt="" />Compliance Standard</a>
                <a href="#"><img src={searchIcon} alt="" />Project Control</a>
              </div>
            </div>
            <div className="related-suggestions">
              <h3>Related Search Terms</h3>
              <div className="Recommendations-list">
                <a href="#"><img src={addendumsIcon} alt="" />Emergency Changes</a>
                <a href="#"><img src={emergencyIcon} alt="" />Asset Data Governance</a>
                <a href="#"><img src={sinIcon} alt="" />Inspection Notices</a>
              </div>
            </div>
          </aside>
    </div>
  )
}

export default searchedRightPart