import HeaderTitleComponent from "../FormComponents/HeaderTitleComponent/HeaderTitleComponent";
import "./MyPicks.css";

const MyPicksPage = () => {
  return (
    <aside className="overview-wrapper mypicksside-widget next-release-dates">
      <HeaderTitleComponent
        title={"My Picks"}
        anchorLink={"#"}
        anchorTitle={"View All"}
      />

      <div className="mypickswidget-grid">
        <a href="/category/addendums" className="mypicksstandard-item">
          <div className="mypicksCategory-title">Addendums</div>
        </a>
        <a
          href="/category/asset-data-governance"
          className="mypicksstandard-item"
        >
          <div className="mypicksCategory-title">Asset Data Governance</div>
        </a>
        <a href="/category/emergency-changes" className="mypicksstandard-item">
          <div className="mypicksCategory-title">Emergency Changes</div>
        </a>
        <a
          href="/category/competence-and-training"
          className="mypicksstandard-item"
        >
          <div className="mypicksCategory-title">Competence and Training</div>
        </a>
        <a
          href="/category/special-inspection-notices"
          className="mypicksstandard-item"
        >
          <div className="mypicksCategory-title">
            Special Inspection Notices (SIN)
          </div>
        </a>
        <a href="/category/capital-investment" className="mypicksstandard-item">
          <div className="mypicksCategory-title">Capital Investment</div>
        </a>
      </div>
    </aside>
  );
};

export default MyPicksPage;
