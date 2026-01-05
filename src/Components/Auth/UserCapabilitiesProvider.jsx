import { useEffect, useState } from "react";
import { useMsal } from "@azure/msal-react";
import { useAuthenticatedApi } from "../../auth";
import { UserContext } from "../../auth.capabilities";
import ProgressSpinnerComponent from "./ProgressSpinner";

const UserCapabilitiesProvider = ({ children }) => {
  const { instance, accounts } = useMsal();
  const [user, setUser] = useState({
    hasAdminRights: false,
    hasInternalUserRights: false,
    hasExternalUserRights: false,
  });
  const [loading, setLoading] = useState(true);

  const { callProtectedApi, apiBaseUrl } = useAuthenticatedApi();

  useEffect(() => {
    const loadUser = async () => {
      if (accounts.length === 0) return;

      try {
        const res = await callProtectedApi(`${apiBaseUrl}/api/v1/auth/me`);

        const me = await res.data;

        if (!me?.success) {
          throw new Error(`/api/v1/auth/me endpoint failed: ${response.status}`);
        }

        setUser({
          hasAdminRights: me.hasAdminRights,
          hasInternalUserRights: me.hasInternalUserRights,
          hasExternalUserRights: me.hasExternalUserRights,
          role: me.role,
          upn: me.upn
        });
      } catch (err) {
        console.error("Failed to load user:", err);
      }

      setLoading(false);
    };

    loadUser();
  }, [accounts, instance]);

  if (loading) {
    return <ProgressSpinnerComponent/>;
  }

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export default UserCapabilitiesProvider;