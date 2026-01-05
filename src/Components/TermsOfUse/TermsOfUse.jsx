import * as React from "react";
import arrorRight from "../../assets/images/arrowRight.svg";
import "./TermsOfUse.css";

function TermsOfUsePage() {
  return (
    <main className="terms-page">
      <section className="titleandbreadcrumb">
        {/* <h1 className="page-title">Terms of Use</h1> */}

        <nav className="breadcrumb">
          <a href="/">Home</a>
          <img src={arrorRight} alt="arrow icon" />
          <span>Terms of Use</span>
        </nav>
      </section>
      <section className="terms-container">
        <section className="terms-banner">
          <div className="banner-content">
            <h2>Terms of Use</h2>
            <p>Last Update: 01/10/2025</p>
          </div>
        </section>

        <section className="terms-content">
          <h3>Welcome to the Network Rail Standards Portal.</h3>
          <p>
            You will find all our standards and controls documentation on this
            website. For a comprehensive user guide, <br />
            please
            <a
              href="/SupplierUserGuide.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              {" "}
              click here
            </a>
            .
          </p>

          <p>
            Standards and controls are published quarterly, on the first
            Saturday of March, June, September, and December.
          </p>

          <p>
            Changes on all new and up-issued Network Rail Standards are
            communicated through the quarterly Change Summary Report. The
            September edition is now available, please{" "}
            <a
              href="/SupplierUserGuide.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              click here
            </a>
            .
          </p>

          <p>
            To view a comprehensive list of all Network Rail standards documents
            on this portal, please{" "}
            <a
              href="/SupplierUserGuide.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              click here
            </a>
            .
          </p>
        </section>
      </section>
    </main>
  );
}

export default TermsOfUsePage;
