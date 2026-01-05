import searchIcon from "../../assets/images/search-icon.svg";
import advanceSearchIcon from "../../assets/images/Advance-search-icon.svg";
import "./SearchBar.css";

const SearchBar = () => {
  return (
    <div className="searchbar-container">
      <form className="searchbar-form">
        <span className="icon-left">
          <img src={searchIcon} alt="Search" />
        </span>

        <input
          type="text"
          placeholder="Search for standard"
        />

        <span className="icon-right">
          <img src={advanceSearchIcon} alt="Advanced Search" />
        </span>
      </form>
    </div>
  );
};

export default SearchBar;