import allCategories from "../../assets/icons/All.svg";
import "./Categories.css";
import HeaderTitleComponent from "../FormComponents/HeaderTitleComponent/HeaderTitleComponent";
import { useState } from "react";
import ModalComponent from "./Components/Modal/ModalComponent";
import CategoriesList from "./Components/CategoriesList/CategoriesList";
import { categoryList } from "./utils";

const CategoriesPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
       console.log(categoryList)

  return (
    <div className="categories-component">
      <HeaderTitleComponent title={"Standard Categories"} />
 

      <div className="categories-group mt-4">
        <div className={"category-wrapper"}>
          <span
            className="category-frame"
            onClick={() => {
              setModalOpen(true);
            }}
          >
            <span
              className="icon-mask"
              aria-hidden="true"
              style={{ "--icon-url": `url("${allCategories}")` }}
            />
            <span>All</span>
          </span>
          <CategoriesList categoryList={categoryList} />
        </div>
      </div>
      <ModalComponent
        modalOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
        }}
      />
    </div>
  );
};

export default CategoriesPage;
