import { Container, Row } from "react-bootstrap";
import style from "./Overview.module.css";
import {
  breadCrumbsHelper,
  defaultAdminUser,
  overViewdata,
  overViewJobdata,
  userProfilebreadcrumbList,
  userProfileOverviewRoleManageHelper,
} from "../../utils";
import BreadCrumbs from "../../../../Common/BreadCrumbs/BreadCrumbs";
import { useEffect, useState } from "react";
import { useUserCapabilities } from "../../../../../auth.capabilities";

const Overview = ({ userdata, profileCategory }) => {
  //console.log("Overview - userdata", userdata);
  const [breadCrumbsList, setBreadCrumbsList] = useState([]);
  const [overviewRoleState, setOverviewRoleState] = useState({});
  const { hasAdminRights, hasInternalUserRights, hasExternalUserRights, role } =
    useUserCapabilities();

  useEffect(() => {
    if (userdata) {
      const breadCrumbsList = breadCrumbsHelper(
        role,
        profileCategory,
        userdata
      );
      setBreadCrumbsList(breadCrumbsList);
      const roleData = userProfileOverviewRoleManageHelper(
        role,
        userdata?.defaultUser
      );
      setOverviewRoleState(roleData);
    } else {
      const list = [
        ...userProfilebreadcrumbList,
        { path: "/", label: defaultAdminUser.username, isEnable: false },
      ];
      setBreadCrumbsList(list);
      const roleData = userProfileOverviewRoleManageHelper(
        role,
        userdata?.defaultUser
      );
      setOverviewRoleState(roleData);
    }
  }, [userdata]);

  return (
    <Container className={style["overview-container"]}>
      <BreadCrumbs breadCrumbsList={breadCrumbsList} />
      <Row xs={12}>
        <section className={style["user-information"]}>
          <div className={style["section"]}>
            <span className={style["user-info-title"]}>
              <h5>User Information</h5>
            </span>
            {hasAdminRights && (
              <span className={`${style["user-info-title-2"]}`}>
                <p className={style["user-info-description"]}>
                  <p>View and manage user information and permissions here..</p>
                </p>
              </span>
            )}

            <div className={`${style["user-info"]}`}>
              {overViewdata.map((od) => (
                <span className={style["section-info"]}>
                  <span className={style["section-title-wrapper"]}>
                    <p className={style["section-title"]}>{od.title}:</p>
                  </span>
                  <span className={style["section-title-data"]}>
                    <p>{od.data} </p>
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>
      </Row>
      <Row>
        {overviewRoleState?.jobDetails && (
          <section className={style["user-information"]}>
            <div className={style["section"]}>
              <span className={style["user-info-title"]}>
                <h5>Job Details</h5>
              </span>
              <div className={`${style["user-info"]}`}>
                {overViewJobdata.map((oj, idx) => (
                  <span className={style["section-info"]} key={oj.title ?? idx}>
                    <span className={style["section-title-wrapper"]}>
                      <p className={style["section-title"]}>{oj.title}:</p>
                    </span>
                    <span className={style["section-title-data"]}>
                      <p>{oj.data} </p>
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}
      </Row>

      <Row>
        {overviewRoleState?.manageUserInfo && (
          <section className={style["user-management"]}>
            <div className={style["section"]}>
              <span className={style["user-management-title"]}>
                <h5>Manage User Information</h5>
              </span>
              <label className={style["form-label"]}>User Type</label>
              <div className={style["select-box"]}>
                <select>
                  <option value="" disabled selected hidden>
                    Select User Type
                  </option>
                  <option>Admin</option>
                  <option>Viewer</option>
                  <option>Manager</option>
                </select>
              </div>
              <div className={style["multi-select-wrapper"]}>
                <label className={style["form-label"]}>Standard Owner</label>
                <div className={style["search-box"]} onclick="openDropdown()">
                  <input
                    type="text"
                    id="searchInput"
                    placeholder="Select Standard"
                    onInput="filterOptions()"
                  />
                </div>
                <div className={style["dropdown"]} id="dropdown">
                  <div
                    className={style["option"]}
                    onclick="selectItem('NR/BR/123456')"
                  >
                    NR/BR/123456
                  </div>
                  <div
                    className={style["option"]}
                    onclick="selectItem('NR/BR/654321')"
                  >
                    NR/BR/654321
                  </div>
                  <div
                    className={style["option"]}
                    onclick="selectItem('NR/BR/987654')"
                  >
                    NR/BR/987654
                  </div>
                  <div
                    className={style["option"]}
                    onclick="selectItem('NR/BR/111222')"
                  >
                    NR/BR/111222
                  </div>
                </div>

                <div className={style["selected-list"]} id="selectedList"></div>
              </div>

              <label className={style["checkbox-row"]}>
                <input type="checkbox" />
                <span>View Restricted Documents</span>
              </label>

              <div className={style["buttons-row"]}>
                <div className={style["left-btns"]}>
                  <button className={style["btn-primary"]}>Save</button>
                  <button className={style["btn-secondary"]}>Clear All</button>
                </div>

                <button className={style["btn-danger"]}>Delete User</button>
              </div>
              {/* </div> */}
            </div>
          </section>
        )}
      </Row>
    </Container>
  );
};

export default Overview;
