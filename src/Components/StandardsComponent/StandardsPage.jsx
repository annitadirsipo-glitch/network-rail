import CardComponent from "../Common/Card/Card";
import HeaderTitleComponent from "../FormComponents/HeaderTitleComponent/HeaderTitleComponent";

import "./standards.css";
import { standardList } from "./utils";

const StandardsPage = () => {
  return (
    <section className="recently-added-standards mt-5">
      <div className="container">
        <HeaderTitleComponent
          title={" Recently Addded Standards"}
          anchorLink={"#"}
          anchorTitle={"View All"}
        />

        <div className="standards-grid mt-5">
          {standardList.map((sl, i) => (
            <CardComponent
              key={i}
              icon={sl.icon}
              title={sl.title}
              description={`${sl.description} - ${sl.date}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
export default StandardsPage;
