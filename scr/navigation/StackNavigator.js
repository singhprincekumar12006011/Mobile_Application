// import React, { useContext } from "react";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";

// import Login from "../auth/Login";

// import AgmStack from "../Dashboard/agm/screens";
// import DmStack from "../Dashboard/dm/screens";
// import DriverStack from "../Dashboard/driver/screens/DriverDashboard";
// import LiftingInchargeStack from "../Dashboard/liftingIncharge/screens";
// import TransporterStack from "../Dashboard/transpoter/screens";
// import DrawerNavigation from "./DrawerNavigator";
// import { StoreContext } from "../contextStore/ContextStore";

// const Stack = createNativeStackNavigator();

// const StackNavigator = () => {
//   const {token} = useContext(StoreContext);
//   return (
//     <>
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="Login" component={Login} />
//       {/* <Stack.Screen name="AGM" component={AgmStack} />
//       <Stack.Screen name="DM" component={DmStack} />
//       <Stack.Screen name="Driver" component={DriverStack} />
//       <Stack.Screen
//         name="LiftingIncharge"
//         component={LiftingInchargeStack}
//       />
//       <Stack.Screen
//         name="Transporter"
//         component={TransporterStack}
//       /> */}
//       <Stack.Screen name="Drawer" component={DrawerNavigation} />
//     </Stack.Navigator>
//     </>
//   );
// };

// export default StackNavigator;

import React, { useContext } from "react";
import { View, Text } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "../auth/Login";

import AgmStack from "../Dashboard/agm/screens";
import DmStack from "../Dashboard/dm/screens";
import DriverStack from "../Dashboard/driver/screens/DriverDashboard";
import LiftingInchargeStack from "../Dashboard/liftingIncharge/screens";
import TransporterStack from "../Dashboard/transpoter/screens";
import DrawerNavigation from "./DrawerNavigator";
import { StoreContext } from "../contextStore/ContextStore";

const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  const { token, loading } = useContext(StoreContext);

  if (loading) {
    // You can return a splash screen or loader here
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!token ? (
        <Stack.Screen name="Login" component={Login} />
      ) : (
        <Stack.Screen name="Drawer" component={DrawerNavigation} />
      )}
    </Stack.Navigator>
  );
};

export default StackNavigator;
