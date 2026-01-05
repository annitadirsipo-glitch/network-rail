import { Col, Row } from "react-bootstrap";
import building from "../../assets/icons/building.svg";
import train from "../../assets/icons/train.svg";
import CardComponent from "../Common/Card/Card";
import HeaderTitleComponent from "../FormComponents/HeaderTitleComponent/HeaderTitleComponent";

import "./FollowingStandards.css";
import { standardList } from "./utils";

const FollowingStandardsPage = () => {
  return (
    <aside className="followingwidgetside- next-release-dates mt-5">
      <HeaderTitleComponent
        title={"Following Standards"}
        anchorLink={"#"}
        anchorTitle={"View All"}
      />

      <div className="followingwidget-grid mt-5">
        {standardList.map((sl, i) => (
          <CardComponent key={i} title={sl.title} icon={sl.icon}>
            <Row>
              <Col>{sl.description}</Col>
              <Col>{sl.additionDetails}</Col>
            </Row>
          </CardComponent>
        ))}
      </div>
    </aside>
  );
};

export default FollowingStandardsPage;
