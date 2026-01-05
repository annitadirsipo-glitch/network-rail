export const ADMIN = "admin"
export const INTERNAL_USER = "internal-user"
export const EXTERNAL_USER = "external-user"

export const DUMMY_ACCESS = {
    hasAdminRights: false, // boolean: has admin access
    hasInternalUserRights: false, // boolean: internal user access
    hasExternalUserRights: true, // boolean: external user access
    role: "external-user", // string: "admin", "internal-user", "external-user"
}