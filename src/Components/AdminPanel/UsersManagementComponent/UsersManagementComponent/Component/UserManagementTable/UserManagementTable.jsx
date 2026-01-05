import { Table } from "react-bootstrap";
import Badge from "react-bootstrap/Badge";
import searchIcon from "../../../../../../assets/images/search-icon.svg";
import filterIcon from "../../../../../../assets/icons/Filter-icon.svg";
import checkBoxTicked from "../../../../../../assets/icons/checkbox-true.svg";
import userIcon from "../../../../../../assets/icons/user-icon.svg";
import moreIcon from "../../../../../../assets/icons/more.svg";
import style from "./badges.module.css";
import "./table.css";
import { accessBgColor } from "../../utils";
import { useNavigate } from "react-router-dom";
import image1 from "../../../../../../assets/images/Diana_Russell.jpg";
import image2 from "../../../../../../assets/images/profilepic.svg";
import image3 from "../../../../../../assets/images/userprofile-engineer.jpg";
import image4 from "../../../../../../assets/images/Robert_Fox.jpg";
import BreadCrumbs from "../../../../../Common/BreadCrumbs/BreadCrumbs";
import { userManagementbreadcrumbList } from "../../../../utils";
const data = [
  {
    id: 1,
    username: "Dianne Russell",
    access: "Standard-User",
    userType: "internal",
    role: "Civil Engineer",
    joiningDate: "01/01/2020",
    emailId: "dianne.russell@gmail.com",
    profilePic: image1,
  },
  {
    id: 2,
    username: "Jacob Brown",
    access: "Admin",
    userType: "Internal",
    role: "Manager",
    joiningDate: "15/03/2021",
    emailId: "jacob.brown@gmail.com",
    profilePic: image2,
  },
  {
    id: 3,
    username: "Darrell stewart",
    access: "Super Admin",
    userType: "Internal",
    role: "Manager",
    joiningDate: "23/07/2019",
    profilePic: image3,
    emailId: "darrell.stewart@gmail.com",
  },
  {
    id: 4,
    username: "Robert Fox",
    access: "General User",
    userType: "External",
    role: "Consultant",
    joiningDate: "01/01/2020",
    emailId: "robert.fox@gmail.com",
    profilePic: image4,
  },
  {
    id: 5,
    username: "Jacob Brown",
    access: "Admin",
    userType: "Internal",
    role: "Manager",
    joiningDate: "15/03/2021",
    emailId: "jacob.brown@gmail.com",
    profilePic: image2,
  },
  {
    id: 6,
    username: "Darrell stewart",
    access: "Super Admin",
    userType: "Internal",
    role: "Manager",
    joiningDate: "23/07/2019",
    profilePic: image3,
    emailId: "darrell.stewart@gmail.com",
  },
  {
    id: 7,
    username: "Robert Fox",
    access: "General User",
    userType: "External",
    role: "Consultant",
    joiningDate: "01/01/2020",
    emailId: "robert.fox@gmail.com",
    profilePic: image4,
  },

  {
    id: 8,
    username: "Jacob Brown",
    access: "Admin",
    userType: "Internal",
    role: "Manager",
    joiningDate: "15/03/2021",
    emailId: "jacob.brown@gmail.com",
    profilePic: image2,
  },
  {
    id: 9,
    username: "Darrell stewart",
    access: "Super Admin",
    userType: "Internal",
    role: "Manager",
    joiningDate: "23/07/2019",
    profilePic: image3,
    emailId: "darrell.stewart@gmail.com",
  },
  {
    id: 10,
    username: "Jacob Brown",
    access: "Admin",
    userType: "Internal",
    role: "Manager",
    joiningDate: "15/03/2021",
    emailId: "jacob.brown@gmail.com",
    profilePic: image2,
  },
];
const UserManagementTable = () => {
  const navigate = useNavigate();

  const navigateUser = (e, data) => {
    e.preventDefault();
    navigate("/profile/overview", {
      state: data,
    });
  };

  return (
    <>
      <BreadCrumbs breadCrumbsList={userManagementbreadcrumbList} />
      <span className="m-1">
        <h3 style={{ color: "#004D71" }}>User Management</h3>
      </span>
      <span className="subtitle">
        <p style={{ color: "#797979" }}>
          Manage your team members - add, edit, or remove users and assign
          roles.
        </p>
      </span>
      <div className="table-header">
        <span className="users-sum d-flex">
          <img src={userIcon} alt="total users" />
          <p className="count-text">4 Users</p>
        </span>
        <span className="usermgtfiltration">
          <form className="usermgtsearch-form">
            <div className="usermgtsearch-input">
              <span className="usermgticon-left">
                <img src={searchIcon} alt="Search" />
              </span>
              <input type="text" placeholder="Search..." />
            </div>
          </form>
          <button className="usermgtfilter-btn">
            <img
              src={filterIcon}
              alt="Filter Icon"
              className="usermgtfilter-icon"
            />
            Filter
          </button>
        </span>
      </div>

      <Table className="users-table">
        <thead>
          <tr>
            <th>
              <img src={checkBoxTicked} alt="Checkbox Icon" />
            </th>
            <th>UserName</th>
            <th>Access</th>
            <th>User Type</th>
            <th>Role</th>
            <th>Joining Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user) => (
            <tr
              key={user.id}
              onClick={(e) => {
                navigateUser(e, user);
              }}
              className="table-row-style"
            >
              <td
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <input className="checkBox-style" type="checkbox" />
              </td>
              <td>{user.username}</td>
              <td className="admin-panel-general-user">
                <Badge
                  pill
                  className={`${style[accessBgColor[user.access]]} ${
                    style["badgeComponent"]
                  }`}
                  // style={{ backgroundColor: accessBgColor[user.access] }}
                >
                  {user.access}
                </Badge>
              </td>
              <td>{user.userType}</td>
              <td>{user.role}</td>
              <td>{user.joiningDate}</td>
              <td
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                {" "}
                <img src={moreIcon} alt="More Icon" />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};
export default UserManagementTable;
