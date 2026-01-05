import { Container, Image } from "react-bootstrap";
import style from "./Card.module.css";

const CardComponent = ({ icon, title, description, children }) => {
  return (
    <Container className={style["card-container"]}>
      <div href="link-to-standard-page.html" className={style["standard-item"]}>
        <div className={style["icon-placeholder"]}>
          <Image src={icon} alt="standard-icon" />
        </div>
        <div className={style["content-details"]}>
          <p className={style["standard-title"]}>{title}</p>
          <div className={style["Sub-details"]}>
            {description && (
              <p className={style["category-name"]}>{description}</p>
            )}
            <div className={style["category-name"]}>{children}</div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default CardComponent;
