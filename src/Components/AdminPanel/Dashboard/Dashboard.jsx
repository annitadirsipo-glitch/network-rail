import BreadCrumbs from "../../Common/BreadCrumbs/BreadCrumbs";
import { dashboardBreadcrumbsList } from "../utils";

const AdminDashBoard = () => {
  return (
    <>
      <BreadCrumbs breadCrumbsList={dashboardBreadcrumbsList} />

      <span className="m-2">
        <h3 style={{ color: "#004D71" }}>Admin Dashboard </h3>
      </span>
      <span className="subtitle">
        <p style={{ color: "#797979" }}>
          Manage statistics and Reports you want to appear to you from here
        </p>
      </span>
    </>
  );
};

export default AdminDashBoard;
