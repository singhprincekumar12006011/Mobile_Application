// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Image,
//   Modal,
// } from "react-native";

// export default function Login() {
//   const [modalVisible, setModalVisible] = useState(false);
//   const [lastPassword, setLastPassword] = useState("");

//   return (
//     <View style={styles.container}>
//       {/* Logo */}
//       <Image
//         source={require("../../assets/jsfc_logo.png")}
//         style={styles.logo}
//         resizeMode="contain"
//       />

//       {/* Title */}
//       <Text style={styles.title}>
//         Welcome To <Text>JSFC</Text>
//       </Text>

//       <Text style={styles.subtitle}>Government of Jharkhand</Text>

//       {/* User ID */}
//       <TextInput
//         style={styles.input}
//         placeholder="User ID"
//         placeholderTextColor="#777"
//       />

//       {/* Password */}
//       <TextInput
//         style={styles.input}
//         placeholder="Password"
//         placeholderTextColor="#777"
//         secureTextEntry
//       />

//       {/* Login Button */}
//       <TouchableOpacity style={styles.button}>
//         <Text style={styles.buttonText}>LOGIN</Text>
//       </TouchableOpacity>

//       {/* Forget Password */}

//       <Text style={styles.footer}>Authorized Personnel Only</Text>
//       <TouchableOpacity onPress={() => setModalVisible(true)}>
//         <Text style={styles.forget}>Forget Password?</Text>
//       </TouchableOpacity>
//       {/* ================= Modal ================= */}
//       <Modal
//         visible={modalVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <View style={styles.overlay}>
//           <View style={styles.modalBox}>
//             <Text style={styles.modalTitle}>Reset Password</Text>

//             {/* Old Password */}
//             <TextInput
//               style={styles.input}
//               placeholder="Old Password"
//               secureTextEntry
//               placeholderTextColor="#777"
//             />

//             {/* New Password */}
//             <TextInput
//               style={styles.input}
//               placeholder="New Password"
//               secureTextEntry
//               placeholderTextColor="#777"
//             />

//             {/* Confirm Password */}
//             <TextInput
//               style={styles.input}
//               placeholder="Confirm Password"
//               secureTextEntry
//               placeholderTextColor="#777"
//             />

//             {/* Password Rule UI */}
//             <Text style={styles.rule}>
//               Password must be 8+ chars, include Uppercase, Lowercase, Number &
//               Special character
//             </Text>

//             {/* Submit */}
//             <TouchableOpacity style={styles.button}>
//               <Text style={styles.buttonText}>Submit</Text>
//             </TouchableOpacity>

//             {/* Close */}
//             <TouchableOpacity
//               style={styles.closeBtn}
//               onPress={() => setModalVisible(false)}
//             >
//               <Text style={styles.buttonText}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//       {/* ================= End Modal ================= */}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//   },
//   logo: {
//     width: 170,
//     height: 170,
//     marginBottom: 15,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: "bold",
//     textAlign: "center",
//     color: "#1a237e",
//   },
//   subtitle: {
//     fontSize: 13,
//     marginBottom: 25,
//     color: "#555",
//   },
//   input: {
//     width: "100%",
//     backgroundColor: "#fff",
//     padding: 14,
//     borderRadius: 6,
//     marginBottom: 12,
//     borderWidth: 1,
//     borderColor: "#ccc",
//   },
//   forget: {
//     alignSelf: "flex-end",
//     color: "#1a237e",
//     fontSize: 13,
//     fontWeight: "bold",
//   },
//   button: {
//     width: "100%",
//     backgroundColor: "#1a237e",
//     padding: 14,
//     borderRadius: 6,
//     alignItems: "center",
//     marginTop: 10,
//   },
//   closeBtn: {
//     width: "100%",
//     backgroundColor: "#c62828",
//     padding: 12,
//     borderRadius: 6,
//     alignItems: "center",
//     marginTop: 8,
//   },
//   buttonText: {
//     color: "#fff",
//     fontWeight: "bold",
//     fontSize: 15,
//   },
//   footer: {
//     marginTop: 10,
//     fontSize: 12,
//     color: "#777",
//   },
//   overlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.5)",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   modalBox: {
//     width: "85%",
//     backgroundColor: "#fff",
//     padding: 20,
//     borderRadius: 10,
//   },
//   modalTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     marginBottom: 10,
//     textAlign: "center",
//     color: "#1a237e",
//   },
// });




import React, { useState, useContext, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StoreContext } from "../contextStore/ContextStore";
import { checkUser } from "../Data/UserDB";

const { width, height } = Dimensions.get("window");

export default function Login() {
  const navigation = useNavigation();
  const { saveSession } = useContext(StoreContext);

  const [modalVisible, setModalVisible] = useState(false);
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Reset password states
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Password validation
  const validatePassword = (pass) => {
    const hasUpperCase = /[A-Z]/.test(pass);
    const hasLowerCase = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    const isLongEnough = pass.length >= 8;

    return {
      hasUpperCase,
      hasLowerCase,
      hasNumber,
      hasSpecialChar,
      isLongEnough,
      isValid: hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar && isLongEnough,
    };
  };

  const passwordValidation = validatePassword(newPassword);

  useEffect(() => {
    const getSession = async () => {
      try {
        const session = await AsyncStorage.getItem("userSession");
        if (session) {
          const parsed = JSON.parse(session);
          console.log("Full Session:", parsed);
          console.log("Token:", parsed.token); 
        }
      } catch (error) {
        console.log("Error reading storage:", error);
      }
    };
    getSession();
  }, []);

  // 🔹 Login Function
  const handleLogin = async () => {
    if (!userId.trim()) {
      Alert.alert("Validation Error", "Please enter User ID");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Validation Error", "Please enter Password");
      return;
    }

    const result = checkUser(userId, password);

    if (!result.status) {
      Alert.alert("Login Failed", result.message);
      return;
    }

    try {
      await saveSession(result); // Save session in Context + AsyncStorage
      Alert.alert("Login Success", `Welcome ${result.role}`);
      navigation.replace("Drawer", { role: result.role });
    } catch (error) {
      Alert.alert("Error", "Failed to save login session");
    }
  };

  const handleResetPassword = () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert("Validation Error", "Please fill all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Validation Error", "New password and confirm password do not match");
      return;
    }

    const validation = validatePassword(newPassword);
    if (!validation.isValid) {
      Alert.alert("Validation Error", "Password does not meet requirements");
      return;
    }

    Alert.alert("Success", "Password reset successfully");
    setModalVisible(false);
    resetModalFields();
  };

  const resetModalFields = () => {
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowOldPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Image
            source={require("../../assets/jsfc_logo_m.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>
            Welcome to{"\n"}
            <Text style={styles.titleBold}>JSFC Portal</Text>
          </Text>
          <Text style={styles.subtitle}>Government of Jharkhand</Text>
          <View style={styles.divider} />
        </View>

        {/* Login Form */}
        <View style={styles.formSection}>
          {/* User ID Input */}
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <Ionicons name="person-outline" size={20} color="#666" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your User ID"
                placeholderTextColor="#999"
                value={userId}
                onChangeText={setUserId}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.icon} />
              <TextInput
                style={[styles.input, styles.passwordInput]}
                placeholder="Enter your Password"
                placeholderTextColor="#999"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color="#666"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Forget Password Link */}
          <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.forgetPasswordContainer}>
            <Text style={styles.forgetPassword}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin} activeOpacity={0.8}>
            <Text style={styles.loginButtonText}>LOGIN</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </TouchableOpacity>

          {/* Footer */}
          <View style={styles.footerContainer}>
            <Ionicons name="shield-checkmark-outline" size={16} color="#666" />
            <Text style={styles.footer}>Authorized Personnel Only</Text>
          </View>
        </View>

        {/* Reset Password Modal */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => {
            setModalVisible(false);
            resetModalFields();
          }}
        >
          <View style={styles.overlay}>
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              style={styles.modalContainer}
            >
              <ScrollView
                contentContainerStyle={styles.modalScrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              >
                <View style={styles.modalBox}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Reset Password</Text>
                    <TouchableOpacity onPress={() => { setModalVisible(false); resetModalFields(); }} style={styles.closeIconButton}>
                      <Ionicons name="close" size={24} color="#666" />
                    </TouchableOpacity>
                  </View>

                  {/* Old, New, Confirm Password Inputs */}
                  {[ 
                    {label: "Old Password", value: oldPassword, set: setOldPassword, show: showOldPassword, toggle: setShowOldPassword},
                    {label: "New Password", value: newPassword, set: setNewPassword, show: showNewPassword, toggle: setShowNewPassword},
                    {label: "Confirm Password", value: confirmPassword, set: setConfirmPassword, show: showConfirmPassword, toggle: setShowConfirmPassword}
                  ].map((item, i) => (
                    <View style={styles.inputContainer} key={i}>
                      <Text style={styles.label}>{item.label}</Text>
                      <View style={styles.inputWrapper}>
                        <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.icon} />
                        <TextInput
                          style={[styles.input, styles.passwordInput]}
                          placeholder={`Enter ${item.label.toLowerCase()}`}
                          secureTextEntry={!item.show}
                          placeholderTextColor="#999"
                          value={item.value}
                          onChangeText={item.set}
                          autoCapitalize="none"
                        />
                        <TouchableOpacity onPress={() => item.toggle(!item.show)} style={styles.eyeIcon}>
                          <Ionicons name={item.show ? "eye-outline" : "eye-off-outline"} size={20} color="#666" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}

                  {/* Password Requirements */}
                  {newPassword.length > 0 && (
                    <View style={styles.requirementsContainer}>
                      <Text style={styles.requirementsTitle}>Password Requirements:</Text>
                      {[
                        { check: passwordValidation.isLongEnough, text: "At least 8 characters" },
                        { check: passwordValidation.hasUpperCase, text: "One uppercase letter" },
                        { check: passwordValidation.hasLowerCase, text: "One lowercase letter" },
                        { check: passwordValidation.hasNumber, text: "One number" },
                        { check: passwordValidation.hasSpecialChar, text: "One special character" },
                      ].map((item, i) => (
                        <View style={styles.requirementRow} key={i}>
                          <Ionicons name={item.check ? "checkmark-circle" : "close-circle"} size={16} color={item.check ? "#4caf50" : "#999"} />
                          <Text style={[styles.requirementText, item.check && styles.requirementMet]}>{item.text}</Text>
                        </View>
                      ))}
                    </View>
                  )}

                  <TouchableOpacity style={styles.loginButton} onPress={handleResetPassword} activeOpacity={0.8}>
                    <Text style={styles.loginButtonText}>RESET PASSWORD</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.cancelButton} onPress={() => { setModalVisible(false); resetModalFields(); }} activeOpacity={0.8}>
                    <Text style={styles.cancelButtonText}>CANCEL</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: width > 600 ? "20%" : 20,
    paddingVertical: 40,
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 30,
  },
  logo: {
    width: width > 600 ? 180 : 150,
    height: width > 600 ? 180 : 150,
    marginBottom: 20,
  },
  title: {
    fontSize: width > 600 ? 24 : 20,
    textAlign: "center",
    color: "#333",
    marginBottom: 8,
  },
  titleBold: {
    fontWeight: "bold",
    color: "#1a237e",
    fontSize: width > 600 ? 28 : 24,
  },
  subtitle: {
    fontSize: width > 600 ? 16 : 14,
    color: "#666",
    marginBottom: 15,
    fontWeight: "500",
  },
  divider: {
    width: 60,
    height: 3,
    backgroundColor: "#1a237e",
    borderRadius: 2,
    marginTop: 10,
  },
  formSection: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: width > 600 ? 40 : 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    paddingHorizontal: 12,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: "#333",
  },
  passwordInput: {
    paddingRight: 40,
  },
  eyeIcon: {
    position: "absolute",
    right: 12,
    padding: 8,
  },
  forgetPasswordContainer: {
    alignSelf: "flex-end",
    marginBottom: 24,
  },
  forgetPassword: {
    color: "#1a237e",
    fontSize: 13,
    fontWeight: "600",
  },
  loginButton: {
    flexDirection: "row",
    backgroundColor: "#1a237e",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1a237e",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  loginButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    marginRight: 8,
    letterSpacing: 0.5,
  },
  footerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
    gap: 6,
  },
  footer: {
    fontSize: 12,
    color: "#666",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
  },
  modalScrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: width > 600 ? "25%" : 20,
    paddingVertical: 20,
  },
  modalBox: {
    backgroundColor: "#fff",
    padding: width > 600 ? 32 : 24,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1a237e",
  },
  closeIconButton: {
    padding: 4,
  },
  requirementsContainer: {
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  requirementsTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
    marginBottom: 10,
  },
  requirementRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  requirementText: {
    fontSize: 12,
    color: "#666",
    marginLeft: 8,
  },
  requirementMet: {
    color: "#4caf50",
    fontWeight: "500",
  },
  cancelButton: {
    backgroundColor: "#f5f5f5",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  cancelButtonText: {
    color: "#666",
    fontWeight: "600",
    fontSize: 15,
  },
});