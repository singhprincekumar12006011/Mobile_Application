import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import StackNavigator from "./scr/navigation/StackNavigator";
import StoreContextProvider from "./scr/contextStore/ContextStore";

const App = () => {
  return (
    <StoreContextProvider>
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
    </StoreContextProvider>
  );
};

export default App;
