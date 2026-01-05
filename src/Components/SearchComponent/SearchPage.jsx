import advanceSearchImage from "../../assets/images/Advance-search-icon.svg";
import searchIcon from "../../assets/images/search-icon.svg";

import style from "./searchPage.module.css";

const SearchPage = () => {
  return (
    <section className={style["search-bar"]}>
      <div className={style["search-inner"]}>
        <div className={style["search-content"]}>
          <form className={style["search-form"]}>
            <div className={style["search-input"]}>
              <span className={style["icon-left"]}>
                <img src={searchIcon} alt="Search Page" />
              </span>

              <input type="text" placeholder="Search..." />

              <span className={style["icon-right"]}>
                <img src={advanceSearchImage} alt="Voice Search" />
              </span>
            </div>
            <button type="submit">Search</button>
          </form>
          <br />
        </div>
      </div>
    </section>
  );
};

export default SearchPage;
