import * as React from "react";
import arrorRight from "../../assets/images/arrowRight.svg";
import "./PrivacyNotice.css";

function PrivacyNoticePage() {
  const handleEmailClick = () => {
    window.location.href =
      "mailto:STSupplierSupport@networkrail.co.uk?subject=Feedback";
  };
  return (
    <main className="privacy-page">
      <section className="titleandbreadcrumb">
        {/* <h1 className="page-title">Privacy Notice</h1> */}

        <nav className="breadcrumb">
          <a href="/">Home</a>
          <img src={arrorRight} alt="arrow icon" />
          <span>Privacy Notice</span>
        </nav>
      </section>
      <section className="privacy-container">
        <section className="notice-banner">
          <div className="banner-content">
            <h2>Privacy Notice</h2>
            <p>Last Update: 01/10/2025</p>
          </div>
        </section>

        <section className="notice-content">
          <h3>How information about you will be used</h3>
          <p>
            This privacy policy relates to personal data processed by Network
            Rail Infrastructure Ltd (data controller) via the Network Rail
            Standards and Controls website. The website is an internal Network
            Rail site.
          </p>
          <p>
            The site will collect personal data when documents are viewed and
            downloaded. The information collected will be:
          </p>
          <ul>
            <li>Full name of the employee</li>
            <li>User identity</li>
            <li>Job title</li>
            <li>Business unit</li>
            <li>Date when document was viewed or downloaded</li>
          </ul>
          <p>
            The personal data will be processed in order to run official reports
            on who has viewed or downloaded documents. These reports can be
            viewed by users and administrators and are for internal use only.
            The administrators can contact individual employees to notify them
            in the event of document changes.
          </p>
          <p>
            Individuals whose personal data is processed have the right to
            access their data and the right to ask for their data to be amended
            (for example, if it is inaccurate).
          </p>
          <p>
            Personal data will not be transferred outside Network Rail and will
            not be transferred outside the European Economic Area.
          </p>
          <p>
            If you need any further information, please contact:
            <br />
            <strong>Neil Whitaker</strong>, Standards & Controls Publications
            Manager
            <br />
            <p onClick={handleEmailClick} className="emailFeedback">
              {" "}
              Email: STSupplierSupport@networkrail.co.uk{" "}
            </p>
          </p>
        </section>
      </section>
    </main>
  );
}

export default PrivacyNoticePage;
