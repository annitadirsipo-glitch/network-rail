import { useLocation, useParams } from "react-router-dom";
import SideMenuNavigation from "../../Common/SideMenuNavigation/SideMenuNavigation";
import { profileMenuList } from "../utils";
import Overview from "./Components/Overview/Overview";
import FollowedStandards from "./Components/FavouriteStandards/FavouriteStandards";
import style from "./UserProfile.module.css";
import { useEffect, useState } from "react";
import { defaultAdminUser, sideMenuListHelper } from "./utils";
import profilePic from "../../../assets/images/profilepic.svg";
import emptyPic from "../../../assets/images/empty.jpg";
import MyTopics from "./Components/MyTopics/MyTopics";

import { useUserProfile } from "../../../auth.user";

import { useUserCapabilities } from "../../../auth.capabilities";

const UserProfileComponent = () => {
  const { name, login, profile, loading } = useUserProfile();

  const { profileCategory } = useParams();
  const [userdata, setUserData] = useState(defaultAdminUser);
  const locationData = useLocation();

  // --------------------------------------------------------------------
  // !-> User capabilities demonstration code, **will be removed in next PR**
  const {
    hasAdminRights,
    hasInternalUserRights, // boolean: internal user access
    hasExternalUserRights, // boolean: external user access
    role, // string: "admin", "internal-user", "external-user"
  } = useUserCapabilities();

  console.log("UserCapabilities", {
    hasAdminRights,
    hasInternalUserRights,
    hasExternalUserRights,
    role,
  });
  // --------------------------------------------------------------------

  useEffect(() => {
    if (locationData.state) {
      setUserData({ ...locationData.state, defaultUser: false });
    } else {
      if (!loading && profile?.id) {
        setUserData({
          ...defaultAdminUser,
          username: `${profile.givenName} ${profile.surname}`,
          emailId: profile.email,
          // Put a default icon here instead of "defaultAdminUser.profilePic" in case the user doesn't have a profile picture
          profilePic: profile.photoUrl || defaultAdminUser.emptyPic,
          defaultUser: true,
        });
      } else {
        setUserData({
          ...defaultAdminUser,
          username: name,
          emailId: login,
          defaultUser: true,
        });
      }
    }
  }, [locationData, name, loading]);

  const mainContent = () => {
    if (profileCategory === "overview") {
      return <Overview userdata={userdata} profileCategory={profileCategory} />;
    } else if (profileCategory === "favourite-standards") {
      return (
        <FollowedStandards
          userdata={userdata}
          profileCategory={profileCategory}
        />
      );
    } else
      return <MyTopics userdata={userdata} profileCategory={profileCategory} />;
  };

  return (
    <div className={`d-flex w-100 gap-4 ${style["user-profile-container"]}`}>
      <div className={`${style["user-profile"]} ${style["side-menu"]}`}>
        <div className={`${style["profile-image"]}`}>
          <img
            className={`${style["ellipse"]}`}
            src={userdata?.profilePic || profilePic}
            alt="User Avatar"
          />
        </div>

        <div className={`${style["user-info"]}`}>
          <span className={`${style["user-name"]}`}>{userdata.username}</span>
          <span className={`${style["user-type"]}`}>
            {userdata.role} &ndash; {userdata.access}
          </span>
          <span className={`${style["user-email"]} mb-5`}>
            <a href={`mailto:${userdata.emailId}`}>{userdata.emailId}</a>
          </span>
        </div>
        <SideMenuNavigation
          sideMenuList={sideMenuListHelper(role)}
          isOpen={true}
          urlParam={profileCategory}
          userdata={userdata}
        />
      </div>

      <div className={style["admin-panel-container"]}>{mainContent()}</div>
    </div>
  );
};

export default UserProfileComponent;
