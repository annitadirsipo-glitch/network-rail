import { Container, Link } from "react-bootstrap";
// import arrowright from "../../../../../../../assets/images/arrowRight.svg";
import arrowright from "../../../../assets/images/arrowRight.svg";

import "./UserManagementTitle.css";
import UserManagementTable from "./Component/UserManagementTable/UserManagementTable";
import SideMenu from "../../../Common/SideMenu/SideMenu";
import { sidebarMenu } from "./utils";
import { useParams } from "react-router-dom";

const UserManagementPage = () => {
  const { adminCategory } = useParams();
  return (
    <Container fluid>
      <div className="d-flex">
        <SideMenu sideMenuList={sidebarMenu} />
      </div>

      <div className="usermgtbreadcrumb">
        <Link href="#" style={{ color: "#6c757d", textDecoration: "none" }}>
          Profile
        </Link>
        <img src={arrowright} alt="arrow icon" />
        <Link href="#">Admin Panel</Link>
        <img src={arrowright} alt="arrow icon" />
        <span>User Management</span>
      </div>
      <br />
      <div className="main">
        <section class="card user-management">
          <span className="usermgtPaga-title">
            <h3 style={{ color: "#004D71" }}>User Management</h3>
          </span>
          <span class="subtitle">
            <p sttyle={{ color: "#797979" }}>
              Manage your team members - add, edit, or remove users and assign
              roles.
            </p>
          </span>
          <span className="usermgtsubtitle">
            <UserManagementTable />
          </span>
        </section>
      </div>
    </Container>
  );
};
export default UserManagementPage;
