import { Image, Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import rightArrowIcon from "../../../assets/icons/arrow.svg";
import styles from "./SideMenuNavigation.module.css";

const SideMenuNavigation = ({
  sideMenuList,
  urlParam,
  isOpen,
  userdata = null,
}) => {
  return (
    <>
      {" "}
      {sideMenuList.map((menuItem) => (
        <Nav.Item
          key={menuItem.path}
          className={`${styles["text-styling"]} ${styles["nav-item"]} ${
            styles["icons-stying"]
          } ${menuItem.path.includes(urlParam) ? styles["active"] : ""}`}
          title={!isOpen ? menuItem.label : undefined} // native tooltip when collapsed
        >
          {menuItem.icon && (
            <Image
              src={menuItem.icon}
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          )}
          {isOpen && (
            <>
              <NavLink to={menuItem.path} state={userdata}>
                {menuItem.label}
              </NavLink>
              <Image
                src={rightArrowIcon}
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
            </>
          )}
        </Nav.Item>
      ))}
    </>
  );
};

export default SideMenuNavigation;
