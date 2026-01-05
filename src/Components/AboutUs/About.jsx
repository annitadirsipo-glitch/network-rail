import { Container, Image } from "react-bootstrap";
import style from "./About.module.css";
import HeaderTitleComponent from "../FormComponents/HeaderTitleComponent/HeaderTitleComponent";

import AboutCard from "./Components/Card";
import aboutUsIcon from "../../assets/icons/aboutIcon.svg";

const AboutComponent = () => {
  return (
    <Container>
      <div className={style["about-us-banner"]}>
        <p className={style["about-us-text"]}>About Us</p>
      </div>
      <div className={style["about-us-content-wrapper"]}>
        <div className={style["about-left-content"]}>
          <p className={style["left-header"]}>
            <Image src={aboutUsIcon} className={style["about-us-icon"]} />
            What are standards and why does Network Rail need them?{" "}
          </p>

          <p className="mb-3 mt-3">
            Network Rail standards are a core component of the Network Rail
            Health and Safety Management System. They:
          </p>

          <ul>
            <p>
              <strong>
                <li>
                  Provide a framework that enables the management of safety,
                  operational and technical risks
                </li>
              </strong>
              in the design, construction and operation of transport
              infrastructure;
            </p>
            <p>
              <strong>
                <li>
                  Establish a consistent, safe and coherent set of policies,
                  processes and guidance
                </li>
              </strong>
              that applies across Network Rail and our supply chain;
            </p>
            <p>
              <strong>
                <li>
                  Provide a consistent means of meeting regulatory and legal
                  responsibilities;
                </li>
              </strong>
            </p>
            <p>
              <strong>
                <li>Improve use of resources,</li>
              </strong>
              leading to greater efficiency and productivity and preventing
              unnecessary operational costs in the <br /> long term. Network
              Rail has a proven track record in significantly reducing costs by
              implementing new or updated standards.
            </p>
          </ul>
          <br />
          <strong>
            All Network Rail people (including contractors and suppliers) are
            expected to adhere to all of the Network Rail standards that are
            relevant to their roles.
          </strong>
        </div>
        <div className={style["about-right-content"]}>
          <HeaderTitleComponent title={"Helpful Links"} />
          <p className="mb-3 mt-3">
            Railway Group Standards (RGS) defines what must be done to achieve
            technical compatibility on the GB mainline network. RGSs set out
            technical requirements applicable to vehicles or the infrastructure,
            or processes applicable to transport operators.
          </p>
          <AboutCard
          // style={{ marginTop: "10px" }}
          // // text={"Crowd Management Good Practice Guidance, 2020."}
          // // fontColor="#fff"
          ></AboutCard>
        </div>
      </div>
    </Container>
  );
};

export default AboutComponent;
