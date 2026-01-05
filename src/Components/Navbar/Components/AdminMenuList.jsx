import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Col, Image, NavDropdown, Row } from "react-bootstrap";
import { useMsal } from "@azure/msal-react";
import userArrowIcon from "../../../assets/images/arrow-icon.svg";
import profileIcon from "../../../assets/icons/profile-icon.svg";

import { useUserProfile } from "../../../auth.user";
import { useUserCapabilities } from "../../../auth.capabilities";
import {
  adminMenuList,
  externalUserMenuList,
  internalUserMenuList,
} from "../Utils";

const AdminMenuList = () => {
  const { hasAdminRights, hasInternalUserRights, hasExternalUserRights } =
    useUserCapabilities();

  const { instance } = useMsal();

  const { name, profile, loading } = useUserProfile();

  const [userAvatar, setUserAvatar] = useState(profileIcon);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    // Applay user name
    if (!loading && profile?.id) {
      // From profile
      setUserName(`${profile.givenName} ${profile.surname}`);
    } else if (name) {
      // From MSAL
      setUserName(name);
    }

    // Apply avatar
    if (!loading && profile?.photoUrl) {
      // From user profile
      setUserAvatar(profile?.photoUrl);
    } else {
      // Default Icon
      setUserAvatar(profileIcon);
    }
  }, [loading, name]);

  const handleLogoutRedirect = (event) => {
    event.preventDefault();
    instance.logoutRedirect();
  };

  return (
    <NavDropdown
      title={
        <button className="user-info">
          <Image className="ellipse" src={userAvatar} alt="User" />

          <div className="user-details">
            <div className="user-name">User Name</div>
            <div className="user-role">{userName}</div>
          </div>
          <img className="icon" src={userArrowIcon} alt="arrow" />
        </button>
      }
      id="basic-nav-dropdown"
      className="navbar-menu-dropdown"
    >
      {/* Admin Menu List */}
      {hasAdminRights &&
        adminMenuList.map((menuItem) => {
          return (
            <>
              {menuItem.label === "Setting" && <NavDropdown.Divider />}
              <NavDropdown.Item>
                <NavLink
                  style={{ color: "#1a1a1a", textDecoration: "none" }}
                  to={menuItem.path}
                  onClick={
                    menuItem.label === "Sign out" ? handleLogoutRedirect : null
                  }
                >
                  <Row className="d-flex mr-1 align-items-end">
                    <Col>
                      <Image src={menuItem.icon} alt="adminpanel" />
                    </Col>
                    <Col>{menuItem.label}</Col>
                  </Row>
                </NavLink>
              </NavDropdown.Item>
            </>
          );
        })}
      {/* Internal User Menu List */}
      {hasInternalUserRights &&
        internalUserMenuList.map((menuItem) => {
          return (
            <>
              {menuItem.label === "Setting" && <NavDropdown.Divider />}
              <NavDropdown.Item>
                <NavLink
                  style={{ color: "#1a1a1a", textDecoration: "none" }}
                  to={menuItem.path}
                  onClick={
                    menuItem.label === "Sign out" ? handleLogoutRedirect : null
                  }
                >
                  <Row className="d-flex mr-1 align-items-end">
                    <Col>
                      <Image src={menuItem.icon} alt="adminpanel" />
                    </Col>
                    <Col>{menuItem.label}</Col>
                  </Row>
                </NavLink>
              </NavDropdown.Item>
            </>
          );
        })}

      {/* External User Menu List */}
      {hasExternalUserRights &&
        externalUserMenuList.map((menuItem) => {
          return (
            <>
              {menuItem.label === "Setting" && <NavDropdown.Divider />}
              <NavDropdown.Item>
                <NavLink
                  style={{ color: "#1a1a1a", textDecoration: "none" }}
                  to={menuItem.path}
                  onClick={
                    menuItem.label === "Sign out" ? handleLogoutRedirect : null
                  }
                >
                  <Row className="d-flex mr-1 align-items-end">
                    <Col>
                      <Image src={menuItem.icon} alt="adminpanel" />
                    </Col>
                    <Col>{menuItem.label}</Col>
                  </Row>
                </NavLink>
              </NavDropdown.Item>
            </>
          );
        })}
    </NavDropdown>
  );
};

export default AdminMenuList;
