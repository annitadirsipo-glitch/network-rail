import HeaderTitleComponent from "../FormComponents/HeaderTitleComponent/HeaderTitleComponent";
import filter from "../../assets/icons/Filter-icon.svg";

import "./RecentVariationsPage.css";

const RecentVariationsPage = () => {
  return (
    <section className="recently-added-standards mt-5">
      <div className="container">
        <HeaderTitleComponent
          title={" Recent Variations"}
          anchorLink={"#"}
          anchorTitle={"View All"}
        />
        <div className="recentVarionsstandards-table-container mb-5">
          <div className="recentVarionstable-header">
            <p className="recentVarionscount-text mt-5">10 Standards</p>
            <button className="recentVarionsfilter-btn">
              <img
                src={filter}
                alt="Filter Icon"
                className="recentVarionsPagefilter-icon"
              />
              Filter
            </button>
          </div>

          <div className="recentVarionstable-wrapper">
            <table className="recentVarionsstandards-table">
              <thead>
                <tr>
                  <th>Reference No.</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Compliance Date</th>
                  <th>Preview / New</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>STD-001</td>
                  <td>Network Cabling Guidelines</td>
                  <td>Infrastructure</td>
                  <td>12/09/2024</td>
                  <td>Preview</td>
                  <td>
                    <button className="recentVarionsview-btn">
                      View Details
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>STD-002</td>
                  <td>Electrical Safety Standards</td>
                  <td>Safety</td>
                  <td>25/11/2024</td>
                  <td>New</td>
                  <td>
                    <button className="recentVarionsview-btn">
                      View Details
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
export default RecentVariationsPage;
