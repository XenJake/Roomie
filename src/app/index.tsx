// import { Redirect } from "expo-router";

// export default function IndexRoute() {
//   return <Redirect href={"/splash" as never} />;
// }

import { Redirect } from "expo-router";
import { useEffect, useState } from "react";

import { getSessionUser } from "@/services/auth";

export default function IndexRoute() {
  const [sessionReady, setSessionReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    async function resolveSession() {
      const user = await getSessionUser();
      setIsAuthenticated(Boolean(user));
      setSessionReady(true);
    }

    resolveSession();
  }, []);

  if (!sessionReady) {
    return null;
  }

  return (
    <Redirect href={(isAuthenticated ? "/household" : "/welcome") as never} />
  );
}
