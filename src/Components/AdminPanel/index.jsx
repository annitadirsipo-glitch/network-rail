import { Container } from "react-bootstrap";
import SideMenu from "../Common/SideMenu/SideMenu";
import { sidebarMenu } from "./UsersManagementComponent/UsersManagementComponent/utils";
import UserManagementTable from "./UsersManagementComponent/UsersManagementComponent/Component/UserManagementTable/UserManagementTable";
import { useParams } from "react-router-dom";
import AdminDashBoard from "./Dashboard/Dashboard";

const AdminPage = () => {
  const { adminCategory } = useParams();

  const renderComponent = () => {
    if (adminCategory === "dashboard") {
      return <AdminDashBoard />;
    } else if (adminCategory === "users-management") {
      return <UserManagementTable />;
    }
  };
  return (
    <Container fluid>
      <div className="d-flex">
        <div>
          <SideMenu sideMenuList={sidebarMenu} />
        </div>
        <div className="p-4">
          <span className="usermgtsubtitle">{renderComponent()}</span>
        </div>
      </div>
    </Container>
  );
};

export default AdminPage;
