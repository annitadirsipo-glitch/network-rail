import { Col, Container, Image, Row } from "react-bootstrap";
import "./Card.css";
const CardComponent = ({
  title,
  percentage,
  text,
  status,
  parentClass,
  imageSrc,
}) => {
  return (
    <Container className={`stat-box ${parentClass}`}>
      <Row className="top">
        <Col className="title p-0">{title}</Col>
        <Col className=" p-0 percentage d-flex align-items-center justify-content-end flex-row">
          <Image src={imageSrc} alt="indicator" className="indicator" />
          {percentage && <Col>{percentage}%</Col>}
        </Col>
      </Row>
      {/* <Row style={{ flex: 1 }}></Row> */}
      <Row className="number" data-key="approvals-count">
        {text}
      </Row>
      <Row className="desc">{status}</Row>
    </Container>
  );
};

export default CardComponent;
