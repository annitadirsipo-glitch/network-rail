import { Container, Image } from "react-bootstrap";
import style from "./Card.module.css";
import Arrow from "../../../assets/icons/arrow.svg";

const AboutCard = ({ cardColor, text, fontColor }) => {
  const helpfulLinks = [
    {
      text: "Crowd Management Good Practice Guidance, 2020.",
      file: "https://www.legislation.gov.uk/uksi/1999/3242/contents/made",
    },
    {
      text: "Network Rail’s Licence Obligations, Office Of Rail And Road (ORR).",
      file: "https://www.orr.gov.uk/guidance-compliance/rail/operator-licences-exemptions/licence-obligations",
    },

    {
      text: "The Railways And Other Guided Transport Systems, ORR.",
      file: "https://www.orr.gov.uk/guidance-compliance/rail/health-safety/laws/rogs",
    },
    {
      text: "Station Capacity Planning Guidance.",
      file: "https://www.networkrail.co.uk/wp-content/uploads/2022/02/Station-Capacity-Planning-Design-Manual-NRGNCIV10003.pdf",
    },
    {
      text: "Station Design Principles.",
      file: "https://networkrail.sharepoint.com/sites/myconnect/ste/Documents/Station%20Design%20Principles.pdf",
    },
  ];

  return (
    // <Container
    //   className={style["about-card-wrapper"]}
    //   style={{ background: cardColor }}
    // >
    //   <p style={{ color: fontColor }}>{text}</p>
    //   <Image src={Arrow} />
    // </Container>

    <Container
      style={{ padding: "0px" }}
      className={style["nr-links-list"]}
      aria-label="Helpful links"
    >
      {helpfulLinks.map((item) => (
        <a
          key={item.text}
          href={item.file}
          target="_blank"
          rel="noopener noreferrer"
          className={style["nr-link-card"]}
        >
          <span className={style["nr-link-text"]}>{item.text}</span>›
        </a>
      ))}
    </Container>
  );
};

export default AboutCard;
