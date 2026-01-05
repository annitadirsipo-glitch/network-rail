import { ADMIN, EXTERNAL_USER, INTERNAL_USER } from "../../../utils/utils";
import { adminDefaultBreadCrumbs, profileMenuList } from "../utils";

export const overViewdata = [{ id: 1, title: 'Telephone', data: '7338222458' },
{ id: 2, title: "Business Telephone", data: '7338222458' },
{ id: 3, title: 'Mobile Phone', data: '7338222458' },
{ id: 4, title: 'Job Address', data: 'Milton Keynes Midsummer Cour' },
{ id: 5, title: 'Building', data: 'United Business Cente' },
{ id: 6, title: 'City', data: 'Milton Keynes' },
{ id: 7, title: 'Area', data: 'Buckinghamshire' },
{ id: 8, title: 'Office', data: 'MK9 2UB' },
]

export const overViewJobdata = [{ id: 9, title: 'Team', data: 'Responsible Team' },
{ id: 10, title: "Employee ID", data: '12345678' },
{ id: 11, title: 'Business Title', data: 'Civil Engineer' },
{ id: 12, title: 'Employee Type', data: 'External' },

]

export const defaultAdminUser = {
    id: 1,
    username: "Jacob Brown",
    access: "Admin",
    userType: "Internal",
    role: "Manager",
    joiningDate: "01/01/2020",
    emailId: "jacob.brown@gmail.com",
}



export const userProfilebreadcrumbList = [
    ...adminDefaultBreadCrumbs,
    { path: "/admin-panel/users-management", label: "User Management", isEnable: true },
];

export const userFavouritebreadcrumbList = [
    ...adminDefaultBreadCrumbs,
    { path: "/admin-panel/favourite-standards", label: "Favourite standards", isEnable: false },
];
export const userMyTopics = [
    ...adminDefaultBreadCrumbs,
    { path: "/admin-panel/my-topics", label: "My Topics", isEnable: false },
];
export const breadCrumbsHelper = (role, profileCategory, userdata) => {
    //these breadcrumbs are for the admin user 
    if (role === "admin") {
        if (profileCategory === "overview") {
            return [
                ...userProfilebreadcrumbList,
                { path: "/", label: userdata?.username, isEnable: false },
            ];
        }
        else if (profileCategory === "favourite-standards") {
            return [
                ...userProfilebreadcrumbList,
                { path: "/", label: userdata?.username, isEnable: false },
            ];
        }
        else if (profileCategory === "my-topics") {
            return [
                ...userProfilebreadcrumbList,
                { path: "/", label: userdata?.username, isEnable: false },
            ];
        }
    }
    //these breadcrumbs are for the internal user 
    else if (role === "internal-user") {
        if (profileCategory === "overview") {
            return [
                { path: "/profile/overview", label: "Profile", isEnable: true },
                { path: "/", label: userdata?.username, isEnable: false },
            ];
        }
        else if (profileCategory === "favourite-standards") {
            return [
                { path: "/profile/overview", label: "Profile", isEnable: true },
                { path: "/", label: userdata?.username, isEnable: false },
            ];
        }
        else if (profileCategory === "my-topics") {
            return [
                { path: "/profile/overview", label: "Profile", isEnable: true },
                { path: "/", label: userdata?.username, isEnable: false },
            ];
        }
    }
    //these breadcrumbs are for the external user 
    else if (role === "external-user") {
        if (profileCategory === "overview") {
            return [
                { path: "/profile/overview", label: "Profile", isEnable: true },
                { path: "/", label: userdata?.username, isEnable: false },
            ];
        }
        else if (profileCategory === "favourite-standards") {
            return [
                { path: "/profile/overview", label: "Profile", isEnable: true },
                { path: "/", label: userdata?.username, isEnable: false },
            ];
        }
        else if (profileCategory === "my-topics") {
            return [
                { path: "/profile/overview", label: "Profile", isEnable: true },
                { path: "/", label: userdata?.username, isEnable: false },
            ];
        }
    }

}


export const userProfileOverviewRoleManageHelper = (role, defaultUser) => {

    /**
     * Determine which sections of the profile overview should be visible/editable
     * based on the current viewer role and whether the viewed profile is the default user.
     *
     * @param {string} role - role constant (uses ADMIN, INTERNAL_USER, EXTERNAL_USER imports)
     * @param {object|null} defaultUser - if present, indicates viewing an existing user; falsy implies creating/managing a user
     * @returns {object} roleObj - { userInfo: boolean, jobDetails: boolean, manageUserInfo: boolean }
     *
     * Rules:
     * - ADMIN: can see user info always; jobDetails visible only when defaultUser exists;
     *          manageUserInfo enabled only when defaultUser is falsy (creating a new user).
     * - INTERNAL_USER or EXTERNAL_USER: can see userInfo and jobDetails, but cannot manage user info.
     */
    const roleObj = {
        userInfo: false,
        jobDetails: false,
        manageUserInfo: false
    }
    if (role === ADMIN) {
        roleObj.userInfo = true
        // Admins see job details only when viewing an existing user
        roleObj.jobDetails = defaultUser ? true : false
        // Admins can manage user info only when there's no defaultUser (i.e., creating a new user)
        roleObj.manageUserInfo = defaultUser ? false : true
    }
    else if (role === INTERNAL_USER || role === EXTERNAL_USER) {
        // Internal and external users can view both user info and job details but cannot manage user info
        roleObj.userInfo = true
        roleObj.jobDetails = true
        roleObj.manageUserInfo = false
    }
    return roleObj
}

export const sideMenuListHelper = (role) => {
    return role === EXTERNAL_USER
        ? profileMenuList.slice(0, 2) : profileMenuList


}