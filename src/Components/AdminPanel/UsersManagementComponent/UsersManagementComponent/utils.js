
import dashboardIcon from "../../../../assets/icons/Dashboard.svg";
import groupManagementIcon from "../../../../assets/icons/groups-icon.svg";
import usersManagementIcon from "../../../../assets/icons/users-icon.svg";
import metadataManagementIcon from "../../../../assets/icons/Metadata-icon.svg";
import aboutUsManagementIcon from "../../../../assets/icons/about-icon.svg";
import faqManagementIcon from "../../../../assets/icons/FAQ-icon.svg";
import reportsManagementIcon from "../../../../assets/icons/reports-icon.svg";

export const sidebarMenu = [
    { label: "Dashboard", icon: dashboardIcon, path: "/admin-panel/dashboard" },
    { label: "Group Management", icon: groupManagementIcon, path: "/admin-panel/group-management" },
    { label: "Users management", icon: usersManagementIcon, path: "/admin-panel/users-management" },
    { label: "MetaData management", icon: metadataManagementIcon, path: "/admin-panel/metadata-management" },
    { label: "About Us Management", icon: aboutUsManagementIcon, path: "/admin-panel/about-us-management" },
    { label: "FAQ Managements", icon: faqManagementIcon, path: "/admin-panel/faq-managements" },
    { label: "Reports", icon: reportsManagementIcon, path: "/admin-panel/reports" },

];

export const accessBgColor = {
    "General User": "general-user",
    "Super Admin": 'super-admin',
    "Admin": 'admin',
    "Standard-User": 'standard-user'
}