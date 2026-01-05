import adminPanelIcon from "../../assets/icons/admin-icon.svg";
import profileIcon from "../../assets/icons/profile-icon.svg";

import groupsIcon from "../../assets/icons/groups-icon.svg";
import favouriteIcon from "../../assets/icons/fav-icon.svg";
import settingIcon from "../../assets/icons/setting-icon.svg";
import helpCentreIcon from "../../assets/icons/help-icon.svg";
import logOutIcon from "../../assets/icons/logout-icon.svg";
import myTopics from "../../assets/icons/my-topics.svg";

// Base lists
export const adminMenuList = [
    { path: "/admin-panel/users-management", label: "Admin panel", icon: adminPanelIcon },
    { path: "/profile/overview", label: "Profile", icon: profileIcon },
    { path: "/profile/favourite-standards", label: "Favourite", icon: favouriteIcon },
    { path: "/settings", label: "Setting", icon: settingIcon },
    { path: "/help-center", label: "Help Center", icon: helpCentreIcon },
    { path: "/", label: "Sign out", icon: logOutIcon },
];

export const internalUserMenuList = [
    { path: "/profile/overview", label: "Profile", icon: profileIcon },
    { path: "/profile/my-topics", label: "My Topics", icon: myTopics },
    { path: "/profile/favourite-standards", label: "Favourite", icon: favouriteIcon },
    { path: "/settings", label: "Setting", icon: settingIcon },
    { path: "/help-center", label: "Help Center", icon: helpCentreIcon },
    { path: "/", label: "Sign out", icon: logOutIcon },
];

export const externalUserMenuList = [
    { path: "/profile/overview", label: "Profile", icon: profileIcon },
    { path: "/profile/favourite-standards", label: "Favourite", icon: favouriteIcon },
    { path: "/settings", label: "Setting", icon: settingIcon },
    { path: "/help-center", label: "Help Center", icon: helpCentreIcon },
    { path: "/", label: "Sign out", icon: logOutIcon },
];


