import ColorCard from "../Common/ColorCard/Card";
import DoughnutChart from "../Common/Charts/DoughnutChart";
import "./OverviewPage.css";
import arrowDown from "../../assets/icons/arrow_down.svg";
import arrowUp from "../../assets/icons/arrow_up.svg";
import HeaderTitleComponent from "../FormComponents/HeaderTitleComponent/HeaderTitleComponent";
import { useUserCapabilities } from "../../auth.capabilities";
import { Col } from "react-bootstrap";

const overViewData = [
  {
    title: "My Active Standards",
    percentage: 12,
    imageSrc: arrowUp,
    text: 70,
    parentClass: "g-1",
    status: "Active system users",
  },
  {
    title: "Downloaded Documents",
    percentage: 12,
    imageSrc: arrowDown,
    text: 20,
    parentClass: "g-2",
    status: "Total documents in library",
  },
  {
    title: "Last Published",
    percentage: 12,
    imageSrc: arrowDown,
    text: 10,
    parentClass: "g-3",
    status: "Approvals pending",
  },
  {
    title: "My Standards Views",
    percentage: 12,
    imageSrc: arrowUp,
    text: 40,
    parentClass: "g-4",
    status: "GB used",
  },
];
const Overview = () => {
  const { hasAdminRights, hasInternalUserRights, hasExternalUserRights } =
    useUserCapabilities();
  return (
    <div className="overview-wrapper" role="region" aria-label="Overview">
      <HeaderTitleComponent title={"Overview"} />

      <section className="overview-section">
        <Col className="col" xs={12} lg={6}>
          <div className="left-grid" aria-hidden="false">
            {overViewData.map((data) => (
              <ColorCard
                key={data.title}
                title={data.title}
                percentage={data.percentage}
                imageSrc={data.imageSrc}
                text={data.text}
                parentClass={data.parentClass}
                status={data.status}
              />
            ))}
          </div>
        </Col>

        <Col
          xs={12}
          lg={6}
          className="right-card"
          role="region"
          aria-label="Documents Summary"
        >
          <div className="chart-title">
            <span>Documents Summary</span>
          </div>
          <DoughnutChart height={300} width={370} filterPosition={"right"} />
        </Col>
      </section>
    </div>
  );
};

export default Overview;
// ...existing code...
