import { Container } from "react-bootstrap";
import currentIcon from "../../../../../assets/icons/current-icon.svg";
import historyIcon from "../../../../../assets/icons/history-icon.svg";
import favoriteIcon from "../../../../../assets/icons/favorite-icon.svg";
import filterIcon from "../../../../../assets/icons/Filter-icon.svg";
import {
  defaultAdminUser,
  breadCrumbsHelper,
  userProfilebreadcrumbList,
} from "../../utils";
import BreadCrumbs from "../../../../Common/BreadCrumbs/BreadCrumbs";
// import { userFavouritebreadcrumbList } from "../../utils";
import { useEffect, useState } from "react";
import { useUserCapabilities } from "../../../../../auth.capabilities";
import style from "./FavouriteStandards.module.css";

const FavouriteStandards = ({ userdata, profileCategory }) => {
  // const [breadCrumbsList, setBreadCrumbsList] = useState([]);
  const [breadCrumbsList, setBreadCrumbsList] = useState([]);
  const { role } = useUserCapabilities();

  useEffect(() => {
    if (userdata) {
      const breadCrumbsList = breadCrumbsHelper(
        role,
        profileCategory,
        userdata
      );
      setBreadCrumbsList(breadCrumbsList);
    } else {
      const list = [
        ...userProfilebreadcrumbList,
        { path: "/", label: defaultAdminUser.username, isEnable: false },
      ];
      setBreadCrumbsList(list);
    }
  }, [userdata]);

  return (
    <>
      <BreadCrumbs breadCrumbsList={breadCrumbsList} />
      <br />
      <section className={style["recently-added-standards"]}>
        <Container className={style.container}>
          <div className={style["categories-table-container"]}>
            <div className={style["table-header"]}>
              <span className="m-2">
                <h5 style={{ color: "#004D71" }}>Favourite Standards </h5>
              </span>
              <button className={style["filter-btn"]}>
                <img
                  src={filterIcon}
                  alt="Filter Icon"
                  className={style["filter-icon"]}
                />
                Filter
              </button>
            </div>

            <div className={style["table-wrapper"]}>
              <table className={style["categories-table"]}>
                <thead className={style["tableheaders-wrapper"]}>
                  <tr>
                    <th>Reference No.</th>
                    <th>Standard Title</th>
                    <th>Status</th>
                    <th>Publication Date</th>
                    <th>Compliance Date</th>
                    <th>Preview/New</th>
                    <th>Favorite</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>12/725/9mn120345p1995</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={currentIcon} alt="history" />
                        Current
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div
                        className={`${style["status-tag"]} ${style.preview}`}
                      >
                        <span className={style["status-dot"]}></span>
                        <span>Preview</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>

                  <tr>
                    <td>12/725/9mn120345p1992</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={historyIcon} alt="history" />
                        History
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div className={`${style["status-tag"]} ${style.new}`}>
                        <span className={style["status-dot"]}></span>
                        <span>New</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>12/725/9mn120345p1995</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={currentIcon} alt="history" />
                        Current
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div
                        className={`${style["status-tag"]} ${style.preview}`}
                      >
                        <span className={style["status-dot"]}></span>
                        <span>Preview</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>

                  <tr>
                    <td>12/725/9mn120345p1992</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={historyIcon} alt="history" />
                        History
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div className={`${style["status-tag"]} ${style.new}`}>
                        <span className={style["status-dot"]}></span>
                        <span>New</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>12/725/9mn120345p1995</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={currentIcon} alt="history" />
                        Current
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div
                        className={`${style["status-tag"]} ${style.preview}`}
                      >
                        <span className={style["status-dot"]}></span>
                        <span>Preview</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>

                  <tr>
                    <td>12/725/9mn120345p1992</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={historyIcon} alt="history" />
                        History
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div className={`${style["status-tag"]} ${style.new}`}>
                        <span className={style["status-dot"]}></span>
                        <span>New</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>12/725/9mn120345p1995</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={currentIcon} alt="history" />
                        Current
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div
                        className={`${style["status-tag"]} ${style.preview}`}
                      >
                        <span className={style["status-dot"]}></span>
                        <span>Preview</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>

                  <tr>
                    <td>12/725/9mn120345p1992</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={historyIcon} alt="history" />
                        History
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div className={`${style["status-tag"]} ${style.new}`}>
                        <span className={style["status-dot"]}></span>
                        <span>New</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>12/725/9mn120345p1995</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={currentIcon} alt="history" />
                        Current
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div
                        className={`${style["status-tag"]} ${style.preview}`}
                      >
                        <span className={style["status-dot"]}></span>
                        <span>Preview</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>

                  <tr>
                    <td>12/725/9mn120345p1992</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={historyIcon} alt="history" />
                        History
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div className={`${style["status-tag"]} ${style.new}`}>
                        <span className={style["status-dot"]}></span>
                        <span>New</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>12/725/9mn120345p1995</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={currentIcon} alt="history" />
                        Current
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div
                        className={`${style["status-tag"]} ${style.preview}`}
                      >
                        <span className={style["status-dot"]}></span>
                        <span>Preview</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>

                  <tr>
                    <td>12/725/9mn120345p1992</td>
                    <td>
                      <a href="#" className={style["category-link"]}>
                        Lorem ipsum dolor sit amet consectetur Co...
                      </a>
                    </td>
                    <td>
                      <span className={style.status}>
                        <img src={historyIcon} alt="history" />
                        History
                      </span>
                    </td>
                    <td className={style.date}>20/06/2025</td>
                    <td className={style.date}>30/7/2025</td>
                    <td className={style["status-cell"]}>
                      <div className={`${style["status-tag"]} ${style.new}`}>
                        <span className={style["status-dot"]}></span>
                        <span>New</span>
                      </div>
                    </td>
                    <td className={`${style["icon-btn"]} ${style.favorite}`}>
                      <img
                        src={favoriteIcon}
                        alt="Not Favorite"
                        className={style["icon-24"]}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className={style["pagination-container"]}>
              <div className={style["results-control"]}>
                <label htmlFor="results-count">Showing:</label>
                <select id="results-count" className={style["results-select"]}>
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="30">30</option>
                </select>
                <label htmlFor="results-count">of 24 results</label>
              </div>

              <div className={style["pagination-controls"]}>
                <button
                  className={`${style["page-btn"]} ${style.prev}`}
                  disabled
                >
                  Prev
                </button>
                <button className={`${style["page-number"]} ${style.active}`}>
                  1
                </button>
                <button className={style["page-number"]}>2</button>
                <button className={`${style["page-btn"]} ${style.next}`}>
                  Next
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default FavouriteStandards;
