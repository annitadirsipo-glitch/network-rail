import { PublicClientApplication, LogLevel } from "@azure/msal-browser";
import { useMsal } from "@azure/msal-react";
import axios from "axios";
import { cleanUserProfileCache } from "./auth.user";

function msalClientBuilder() {
    const instance = new PublicClientApplication(msalConfig);

    instance.addEventCallback((event) => {
        if (event.eventType === "msal:loginSuccess" ||
            event.eventType === "msal:logoutSuccess") {
            cleanUserProfileCache();
        }
    });

    if (import.meta.env.DEV) {

        // ! Bypass auth for limited development mode only; will be removed soon
        if (import.meta.env.VITE_DEV_BYPASS_AUTH === "true") {
            console.log("!--> AUTH BYPASS MODE ENABLED");

            const id = "dev-mock";
            const name = "Dev, Mock";
            const email = "dev@mock.local";

            // Account mock
            instance.getAllAccounts = () =>
                [
                    {
                        homeAccountId: id,
                        environment: "localhost",
                        tenantId: "dev",
                        username: email,
                        idTokenClaims: {
                            name,
                            preferred_username: email,
                        }
                    }
                ];
        }
    }

    return instance;
}

export const msalConfig = {
    auth: {
        clientId: import.meta.env.VITE_AUTH_SPA_CLIENT_ID,
        authority: import.meta.env.VITE_AUTH_AUTHORITY,
        redirectUri: import.meta.env.VITE_AUTH_REDIRECT_URL,
        postLogoutRedirectUri: import.meta.env.VITE_AUTH_POST_LOGOUT_URL,
    },
    cache: {
        cacheLocation: "sessionStorage",
        storeAuthStateInCookie: false,
    },
    system: {
        loggerOptions: {
            loggerCallback: (level, message, containsPii) => {
                // MSAL Logging for devlopment mode only
                if (import.meta.env.DEV) {
                    // PII should be removed unless you need to check it...
                    if (containsPii) return;
                    console.log(`[MSAL@L${level}] ${message}`);
                }
            },
            logLevel: LogLevel.Error,
            // logLevel: LogLevel.Info,
        },
    },
};

export const msalInstance = msalClientBuilder();

export const apiScope = JSON.parse(import.meta.env.VITE_AUTH_APIS_SCOPE);

export const apiConfig = {
    baseUrl: import.meta.env.VITE_API_BASE_URL,
};

export const useAuthenticatedApi = () => {
    const { instance, accounts } = useMsal();

    console.log(instance,accounts)

    const account = accounts[0];

    const callProtectedApi = async (url, options = {}) => {
        if (!account) {
            // Guard in case...
            console.warn("No account, please sign in first");
            return null;
        }

        // Retrieve token
        const token = (await instance.acquireTokenSilent({
            scopes: apiScope,
            account
        })).accessToken;

        // Do request
        return axios({
            url,
            ...options,
            headers: {
                ...(options.headers || {}),
                Authorization: `Bearer ${token}`
            }
        });
    };

    return { callProtectedApi, apiBaseUrl: apiConfig.baseUrl };
};

/***
//------------------------------------------
// Snippet: Retrieve user capabilities
//------------------------------------------

// Import useUserCapabilities hook
import { useUserCapabilities } from "../auth.capabilities";

// Use hook to retrieve user capabilities
const {
    hasAdminRights,         // boolean: has admin access
    hasInternalUserRights,  // boolean: internal user access
    hasExternalUserRights,  // boolean: external user access
    role                    // string: "admin", "internal-user", "external-user"
} = useUserCapabilities();

//------------------------------------------
// Snippet: Protected API call
//------------------------------------------

import { useAuthenticatedApi } from "../auth";

const { 
    callProtectedApi,   // Method to call a protected API
    apiBaseUrl          // backend base url (configured inside .env file: VITE_API_BASE_URL)
} = useAuthenticatedApi();

// Example backend call
const response = await callProtectedApi(`${apiBaseUrl}/api/v1/auth/me`);

// backend response payload
const payload = await res.data;

//------------------------------------------
//------------------------------------------
***/

