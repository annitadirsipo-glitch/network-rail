import { color } from "chart.js/helpers";

export const adminDefaultBreadCrumbs = [
    { path: "/profile/overview", label: "Profile", isEnable: true },
    {
        path: "/admin-panel/users-management",
        label: "Admin Panel",
        isEnable: true,
    },
];

export const userManagementbreadcrumbList = [
    ...adminDefaultBreadCrumbs,
    { path: "/admin-panel", label: "User Management", isEnable: false },
];

export const dashboardBreadcrumbsList = [
    ...adminDefaultBreadCrumbs,
    { path: "/admin-panel", label: "Dashboard", isEnable: false, style: { color: "Blue" } },
]

export const profileMenuList = [
    { label: "Overview", icon: "", path: "/profile/overview" },

    {
        label: "Favourite Standards",
        icon: "",
        path: "/profile/favourite-standards",
    },
    {
        label: "Owned Standards",
        icon: "",
        path: "/profile/my-topics",
    },
];

