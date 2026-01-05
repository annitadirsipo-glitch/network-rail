import { Container, Image } from "react-bootstrap";
import style from "./HelpCentre.module.css";

// import help-centreCard from "./Components/Card";

const HelpCentreComponent = () => {
  return (
    <Container>
      <div className={style["help-centre-banner"]}>
        <p className={style["help-centre-text"]}>Help Centre</p>
      </div>
      <div className={style["help-centre-content-wrapper"]}>
        <div className={style["help-centre-left-content"]}>
          <p className={style["title"]}>
            Get in Touch with <br /> Our Team
          </p>
          <span style={{ color: "#8a8a8a", fontSize: "16px" }}>
            Please feel free to contact us and we will get back to you as soon
            as we can
          </span>
        </div>
        <div className={style["help-centre-right-content"]}>
          <section className={style["contact-form"]}>
            <div className={style["form-group"]}>
              <label for="question">Your question about?</label>
              <select id="question" style={{ color: "#8a8a8a" }}>
                <option value="" disabled selected>
                  What is your question about?
                </option>
                <option value="standards">Standards & Controls</option>
                <option value="training">Training</option>
                <option value="jobs">Jobs</option>
                <option value="support">Technical Support</option>
              </select>
            </div>

            <div className={style["form-group"]}>
              <label for="message">Message</label>
              <textarea
                id="message"
                placeholder="Write your massage..."
              ></textarea>
            </div>

            <div className={style["checkbox-row"]}>
              <input type="checkbox" id="agree" />
              <label for="agree">
                By signing up, you agree to our terms and our
                <a href="/privacy-notice"> Privacy Policy</a> agreement.
              </label>
            </div>

            <button className={style["send-btn"]}>Send</button>
          </section>
        </div>
      </div>
    </Container>
  );
};

export default HelpCentreComponent;
