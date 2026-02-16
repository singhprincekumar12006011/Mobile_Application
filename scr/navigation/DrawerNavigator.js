import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import DriverDashboard from "../Dashboard/driver/screens/DriverDashboard";
import Profile from "../Dashboard/driver/screens/Profile";
import AppHeader from "../Dashboard/components/AppHeader";
import { StatusBar } from "expo-status-bar";
import { StoreContext } from "../contextStore/ContextStore";

const Drawer = createDrawerNavigator();

// Custom Drawer content
const CustomDrawerContent = (props) => {
  const { logout } = useContext(StoreContext);

  const handleLogout = () => {
    logout(); // clear token and session
    props.navigation.replace("Login"); // go back to login
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1, justifyContent: "space-between" }}>
      <View>
        <DrawerItemList {...props} />
      </View>

      {/* Logout Button at bottom */}
      <View style={styles.logoutContainer}>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
};

const DrawerNavigation = () => {
  return (
    <>
      <StatusBar backgroundColor="#f4f6f9" barStyle="dark-content" translucent={false} />

      <Drawer.Navigator
        screenOptions={{
          headerTitle: () => <AppHeader />,
          drawerPosition: "right",
          drawerStyle: {
            backgroundColor: "#f4f6f9",
            width: "60%",
          },
        }}
        drawerContent={(props) => <CustomDrawerContent {...props} />}
      >
        <Drawer.Screen name="Driver" component={DriverDashboard} />
        <Drawer.Screen name="Profile" component={Profile} />
      </Drawer.Navigator>
    </>
  );
};

const styles = StyleSheet.create({
  logoutContainer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  logoutButton: {
    backgroundColor: "#f44336",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default DrawerNavigation;
