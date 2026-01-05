import { Link } from "react-router-dom";
import style from "./CategoriesList.module.css";

const CategoriesList = ({ categoryList }) => {
  return categoryList.map((category, i) => {
    return (
      <Link
        to={category.linkTo}
        className={style["category-frame"]}
        key={`${category.categoryName}-${i}`}
      >
        {/* SVG color will be controlled in CSS via background-color */}
        <span
          className={style["icon-mask"]}
          aria-hidden="true"
          style={{ "--icon-url": `url("${category.imgSrc}")` }}
        />
        <span>{category.categoryName}</span>
      </Link>
    );
  });
};

export default CategoriesList;
