import SearchPage from "../SearchLandingPageComponent/SearchPage";
import CategoriesPage from "../CategoriesComponent/Categories";
import StandardsPage from "../StandardsComponent/StandardsPage";
import MyPicksPage from "../MyPicksComponent/MyPicks";
import FollowingStandardsPage from "../FollowingStandardsComponent/FollowingStandards";
import RecentVariationsPage from "../RecentVariationsComponent/RecentVariationsPage";
import SubscribePage from "../SubscribeComponent/Subscribe";
import Overview from "../OverviewComponent/OverviewPage";
import { useUserCapabilities } from "../../auth.capabilities";
import { Col, Container, Row } from "react-bootstrap";

const LandingPage = () => {
  const { hasAdminRights, hasInternalUserRights, hasExternalUserRights } =
    useUserCapabilities();

  return (
    <Container fluid>
      <SearchPage />
      <CategoriesPage />
      <Row>
        <Col xs={12} lg={hasAdminRights ? 12 : 8}>
          {(hasInternalUserRights || hasAdminRights) && <Overview />}
          {(hasInternalUserRights || hasExternalUserRights) && (
            <StandardsPage />
          )}
          {hasInternalUserRights && <RecentVariationsPage />}
        </Col>

        <Col xs={12} lg={hasAdminRights ? 12 : 4}>
          {(hasInternalUserRights || hasExternalUserRights) && (
            <>
              <MyPicksPage />
              <FollowingStandardsPage />
              <SubscribePage />
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default LandingPage;
