import { useState } from "react";
import advanceSearchImage from "../../assets/images/Advance-search-icon.svg";
import searchIcon from "../../assets/images/search-icon.svg";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import Image from "react-bootstrap/Image";
import style from "./searchPage.module.css";
import { useNavigate } from "react-router-dom";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]); // results returned from API
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // only update query while typing — no suggestions/autocomplete
  const handleInputChange = (e) => {
    setQuery(e.target.value);
    // hide previous results while editing
    setShowResults(false);
  };

  const handleSelect = (val) => {
    setQuery(val);
    setShowResults(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query || !query.trim()) return;

    // Navigate to the searchedPage with query as a URL parameter
    navigate(`/searchedPage?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      <Container className={style["search-bar"]}>
        <Row className={style["search-inner"]}>
          <Col className={style["search-content"]}>
            <Form className={style["search-form"]} onSubmit={handleSubmit}>
              <Col className={style["search-input"]}>
                <Col className={style["icon-left"]}>
                  {/* <Image src={searchIcon} alt="Search Page" /> */}
                  <button
                    type="submit"
                    className={style["icon-button"]}
                    aria-label="Search"
                    disabled={loading}
                  >
                    <Image src={searchIcon} alt="Search Page" />
                  </button>
                </Col>

                <Form.Control
                  placeholder="Search..."
                  aria-label="Search..."
                  type="text"
                  value={query}
                  onChange={handleInputChange}
                  onFocus={() => query && setShowResults(results.length > 0)}
                />

                <Col className={style["icon-right"]}>
                  <Image src={advanceSearchImage} alt="Voice Search" />
                </Col>

                {showResults && results.length > 0 && (
                  <div className={style.dropdown}>
                    {results.map((item, i) => (
                      <div
                        key={i}
                        className={style.dropdownItem}
                        onClick={() => handleSelect(item)}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </Col>

              <Button
                className={style["button-style"]}
                type="submit"
                disabled={loading}
              >
                {loading ? "Searching..." : "Search"}
              </Button>
            </Form>
          </Col>
        </Row>

        <Row className={`${style["search-inner"]} mt-2`}>
          <Col className={style["search-content"]}>
            <Col className={style["search-form"]}>
              <Col className={`col-lg-6 mx-auto ${style["text-center"]}`}>
                <div className={style["tags"]}>
                  <a href="#" className={style["tag"]}>
                    Tag One
                  </a>
                  <a href="#" className={style["tag"]}>
                    Tag Two
                  </a>
                  <a href="#" className={style["tag"]}>
                    Tag Three
                  </a>
                </div>
              </Col>
            </Col>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default SearchPage;
