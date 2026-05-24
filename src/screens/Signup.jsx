import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
} from "lucide-react-native";

import {
  useNavigation,
} from "@react-navigation/native";

export default function Signup() {

  const navigation =
    useNavigation();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const [confirmPassword,
    setConfirmPassword] =
    useState("");

  const [showPassword,
    setShowPassword] =
    useState(false);

  const [showConfirmPassword,
    setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  // ANIMATION
  const fadeAnim =
    useRef(
      new Animated.Value(0)
    ).current;

  const slideAnim =
    useRef(
      new Animated.Value(80)
    ).current;

  useEffect(() => {

    Animated.parallel([
      Animated.timing(
        fadeAnim,
        {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }
      ),

      Animated.spring(
        slideAnim,
        {
          toValue: 0,
          friction: 7,
          tension: 40,
          useNativeDriver: true,
        }
      ),
    ]).start();

  }, []);

  const handleSignup = () => {

    setLoading(true);

    setTimeout(() => {

      setLoading(false);

      navigation.navigate(
        "Login"
      );

    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* BACKGROUND */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >

        <ScrollView
          showsVerticalScrollIndicator={
            false
          }
        >

          <Animated.View
            style={[
              styles.content,
              {
                opacity: fadeAnim,

                transform: [
                  {
                    translateY:
                      slideAnim,
                  },
                ],
              },
            ]}
          >

            {/* HEADER */}
            <View style={styles.top}>
              <Text style={styles.logo}>
                Nature ID
              </Text>

              <Text
                style={styles.subtitle}
              >
                Create your tourism
                account 🌿
              </Text>
            </View>

            {/* CARD */}
            <View style={styles.card}>

              <Text style={styles.title}>
                Sign Up ✨
              </Text>

              {/* NAME */}
              <View style={styles.inputBox}>
                <User
                  size={20}
                  color="#009688"
                />

                <TextInput
                  placeholder="Full Name"
                  value={name}
                  onChangeText={setName}
                  style={styles.input}
                />
              </View>

              {/* EMAIL */}
              <View style={styles.inputBox}>
                <Mail
                  size={20}
                  color="#009688"
                />

                <TextInput
                  placeholder="Email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  style={styles.input}
                />
              </View>

              {/* PASSWORD */}
              <View style={styles.inputBox}>
                <Lock
                  size={20}
                  color="#009688"
                />

                <TextInput
                  placeholder="Password"
                  secureTextEntry={
                    !showPassword
                  }
                  value={password}
                  onChangeText={
                    setPassword
                  }
                  style={styles.input}
                />

                <TouchableOpacity
                  onPress={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword ? (
                    <EyeOff
                      size={20}
                      color="#777"
                    />
                  ) : (
                    <Eye
                      size={20}
                      color="#777"
                    />
                  )}
                </TouchableOpacity>
              </View>

              {/* CONFIRM PASSWORD */}
              <View style={styles.inputBox}>
                <Lock
                  size={20}
                  color="#009688"
                />

                <TextInput
                  placeholder="Confirm Password"
                  secureTextEntry={
                    !showConfirmPassword
                  }
                  value={
                    confirmPassword
                  }
                  onChangeText={
                    setConfirmPassword
                  }
                  style={styles.input}
                />

                <TouchableOpacity
                  onPress={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff
                      size={20}
                      color="#777"
                    />
                  ) : (
                    <Eye
                      size={20}
                      color="#777"
                    />
                  )}
                </TouchableOpacity>
              </View>

              {/* BUTTON */}
              <TouchableOpacity
                style={styles.button}
                activeOpacity={0.8}
                onPress={handleSignup}
              >

                {loading ? (
                  <ActivityIndicator
                    color="#fff"
                  />
                ) : (
                  <Text
                    style={
                      styles.buttonText
                    }
                  >
                    SIGN UP
                  </Text>
                )}

              </TouchableOpacity>

              {/* LOGIN */}
              <View
                style={styles.footer}
              >
                <Text
                  style={styles.footerText}
                >
                  Already have account?
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate(
                      "Login"
                    )
                  }
                >
                  <Text
                    style={
                      styles.loginText
                    }
                  >
                    Login
                  </Text>
                </TouchableOpacity>
              </View>

            </View>

          </Animated.View>

        </ScrollView>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F4FFFD",
  },

  circle1: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor:
      "rgba(0,150,136,0.12)",

    position: "absolute",
    top: -80,
    left: -60,
  },

  circle2: {
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor:
      "rgba(0,150,136,0.10)",

    position: "absolute",
    bottom: -60,
    right: -40,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 50,
  },

  top: {
    marginBottom: 35,
  },

  logo: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#009688",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginTop: 10,
    fontSize: 15,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 35,
    padding: 25,

    shadowColor: "#009688",
    shadowOffset: {
      width: 0,
      height: 10,
    },

    shadowOpacity: 0.15,
    shadowRadius: 20,

    elevation: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#111",
  },

  inputBox: {
    height: 60,
    backgroundColor: "#F7F9FC",
    borderRadius: 18,

    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 18,
    marginBottom: 18,
  },

  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
  },

  button: {
    height: 60,
    backgroundColor: "#009688",
    borderRadius: 18,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  footerText: {
    color: "#666",
  },

  loginText: {
    color: "#009688",
    fontWeight: "bold",
    marginLeft: 5,
  },
});