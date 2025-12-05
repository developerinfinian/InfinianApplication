import React, { useState, useMemo } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";
import { AuthContext } from "./src/context/AuthContext";

export default function App() {
  const [auth, setAuth] = useState(null);

  const authContextValue = useMemo(
    () => ({
      auth,
      login: (authData) => setAuth(authData),
      logout: () => setAuth(null),
    }),
    [auth]
  );

  return (
    <AuthContext.Provider value={authContextValue}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </AuthContext.Provider>
  );
}
