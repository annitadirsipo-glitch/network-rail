import { Col } from "react-bootstrap";
import "./HeaderTitle.css";

const HeaderTitleComponent = ({ title, anchorTitle, anchorLink, style }) => {
  return (
    <Col className="category-header-line" style={style}>
      <h3>{title}</h3>
      <hr />
      {anchorTitle && (
        <a href={anchorLink} className="view-all-text">
          {anchorTitle}
        </a>
      )}
    </Col>
  );
};

export default HeaderTitleComponent;
