// import { createContext, useContext } from "react";

// export const UserContext = createContext(null);

// export const useUserCapabilities = () => useContext(UserContext);

import { createContext, useContext, useMemo } from "react";
import { useMsal } from "@azure/msal-react";

export const UserContext = createContext(null);

export const UserCapabilitiesProvider = ({ children }) => {
const { accounts, inProgress } = useMsal();

const value = useMemo(() => {
// MSAL still initializing or no user yet
if (inProgress !== "none" || !accounts.length) {
return {
isLoading: true,
role: null,
};
}

const claims = accounts[0].idTokenClaims;

// Entra app roles → usually array
const apiRole = claims?.roles?.[0]; // single-role model

const role = apiRole?.startsWith("api.")
? apiRole.slice(4)
: apiRole;

console.log(role)

return {
role, // "admin" | "internal-user" | "external-user"

isAdmin: role === "admin",
isInternal: role === "internal-user",
isExternal: role === "external-user",

isLoading: false,
};
}, [accounts, inProgress]);

console.log(value,'Total value')

return (
<UserContext.Provider value={value}>
{children}
</UserContext.Provider>
);
};

export const useUserCapabilities = () => useContext(UserContext);