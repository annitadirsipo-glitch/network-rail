import { Navbar, Container, Nav } from "react-bootstrap";
import logo from "../../assets/icons/NWR_logo_colored.svg";
// import logo from "../../assets/images/Logo.svg";
import notificationIcon from "../../assets/images/Notification-icon.svg";
import "./navbar.css";
import { Link, NavLink } from "react-router-dom";
import AdminMenuList from "./Components/AdminMenuList";

const NavbarComponent = () => {
  return (
    <Navbar
      bg="light"
      data-bs-theme="light"
      expand="lg"
      collapseOnSelect
      className="navbar-wrapper"
    >
      <Container fluid className="container-wrapper">
        <NavLink to={"/"}>
          <Navbar.Brand className="d-flex align-items-center">
            <img src={logo} alt="NWR" width={120} height={50} />
          </Navbar.Brand>
        </NavLink>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />

        <Navbar.Collapse id="responsive-navbar-nav">
          {/* Center navigation: stacked on small screens, horizontal from lg */}
          <Nav className="d-flex flex-column flex-lg-row align-items-center mx-auto w-70 center-nav">
            <Link to="/" className="font-bold">
              For You
            </Link>
            <Link to="/steering-groups" className="font-bold">
              Steering Groups
            </Link>
            <Link to="/about-us" className="font-bold">
              About Us
            </Link>
            <Link to="/faq" className="font-bold">
              FAQ
            </Link>
          </Nav>

          <Nav className="d-flex flex-column flex-lg-row align-items-center ms-lg-auto w-30">
            <div className="notification-and">
              <button className="notification-button">
                <div className="notification">
                  <img
                    className="icon"
                    src={notificationIcon}
                    alt="Notifications"
                  />
                </div>
              </button>

              <AdminMenuList />
            </div>
            {/* <Nav.Link href="#sign-up" className="font-bold">
              <Button className="btn btn-sm signup-button">Sign Up</Button>
            </Nav.Link> */}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
