// SideMenu.jsx
import { Nav, Image } from "react-bootstrap";
import "./SideMenu.css";
import { useState } from "react";
import sidebarIcon from "../../../assets/icons/flowbite_close-sidebar-outline.svg";
import { useParams } from "react-router-dom";
import SideMenuNavigation from "../SideMenuNavigation/SideMenuNavigation";

const SideMenu = ({ sideMenuList }) => {
  const { adminCategory } = useParams();
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className={`sidebar ${isOpen ? "" : "is-collapsed"}`}>
      <Nav className="flex-column pt-2 h-100 align-items-center">
        <div className="sidebar-heading text-styling">
          {isOpen && <span>Admin Panel</span>}
          <Image
            src={sidebarIcon}
            alt="Toggle sidebar"
            width={20}
            height={20}
            onClick={() => setIsOpen((v) => !v)}
          />
        </div>
        <SideMenuNavigation
          sideMenuList={sideMenuList}
          isOpen={isOpen}
          urlParam={adminCategory}
        />
      </Nav>
    </div>
  );
};

export default SideMenu;
