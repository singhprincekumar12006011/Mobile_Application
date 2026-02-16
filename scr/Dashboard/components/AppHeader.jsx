import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const AppHeader = () => {
  const navigation = useNavigation();

  const goDashboard = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Dashboard" }],
    });
  };

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.8}
      onPress={goDashboard}
    >
      <Image
        source={require("../../../assets/jsfc_logo_m.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.line} />

      <Text style={styles.title}>JSFC</Text>
    </TouchableOpacity>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "90%",
    gap: 10,
  },
  logo: {
    width: 42,
    height: 42,
    backgroundColor: "#fff",
    borderRadius: 50,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
  },
  line: {
    width: 2,
    height: 25,
    backgroundColor: "#c5c5c5",
  },
});
