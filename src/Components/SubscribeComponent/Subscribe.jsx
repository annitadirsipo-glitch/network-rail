import "./Subscribe.css";
import HeaderTitleComponent from "../FormComponents/HeaderTitleComponent/HeaderTitleComponent";

const SubscribePage = () => {
  return (
    <aside className="subscribeside-widget mt-5">
      {/* <div className="subscribeheader-line">
            <h3>Subscribe </h3>
            <hr />
        </div> */}
      <HeaderTitleComponent
        title={"Subscribe"}
        anchorLink={"#"}
        anchorTitle={"View All"}
      />

      <div className="subscribewidget-grid mt-5">
        <div className="subscribestandard-item">
          <div className="subscribecontent-details">
            <h2 className="subscribewidget-title">Subscribe to updates</h2>
            <p className="subscribediscription">
              Get the latest standards updates from Network Rail standards and
              controls.
            </p>
            <input
              type="email"
              className="subscribeemail-input"
              placeholder="email@networkrail.com"
            />
            <a href="#" className="subscribeSubscribe-button">
              Subscribe
            </a>
            <div className="subscribeterms-section">
              <label className="subscribecheckbox-container">
                <input type="checkbox" id="subscribetermsCheckbox" />
                <span className="subscribecheckmark"></span>
              </label>
              <p className="subscribeterms-text">
                By signing up, you agree to our
                <a href="#" className="subscribeterms-link">
                  terms of use
                </a>{" "}
                and our
                <a href="#" className="subscribeterms-link">
                  Privacy Policy
                </a>{" "}
                agreement.
              </p>
            </div>
            <div className="subscribeterms-section">
              <label className="subscribecheckbox-container">
                <input type="checkbox" id="subscribetermsCheckbox" />
                <span className="subscribecheckmark"></span>
              </label>
              <p className="subscribeterms-text">
                By signing up, you agree to receive all the updates and new
                releases by email.
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SubscribePage;
