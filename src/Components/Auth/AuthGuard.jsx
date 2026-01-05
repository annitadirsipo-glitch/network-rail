import { useEffect, useRef } from "react";
import { useLocation, matchPath } from "react-router-dom";
import { useMsal } from "@azure/msal-react";
import { apiScope } from "../../auth";
import ProgressSpinnerComponent from "./ProgressSpinner";
import LogoutSuccessComponent from "./LogoutSuccess";

const AuthGuardComponent = () => {
  const hasLoggedInRef = useRef(false);
  const { instance, accounts, inProgress } = useMsal();

  const location = useLocation();

  const isLogoutPage = !!matchPath(
    { path: "/logout", end: false },
    location.pathname
  );

  useEffect(() => {
    // ! To prevent on double-rendering auth loop during development with strict-mode
    if (hasLoggedInRef.current) return;
    hasLoggedInRef.current = true;

    if (isLogoutPage) return;

    if (inProgress !== "none") return;

    if (accounts.length === 0) {
      instance
        .loginRedirect({ scopes: apiScope })
        .catch((e) => console.error(e));
    }
  }, [accounts, inProgress, isLogoutPage]);

  if (isLogoutPage) {
    return <LogoutSuccessComponent />;
  }

  return <ProgressSpinnerComponent />;
};

export default AuthGuardComponent;
