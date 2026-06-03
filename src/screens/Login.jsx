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
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
} from "lucide-react-native";

import {
  useNavigation,
} from "@react-navigation/native";

// IMPORT ASYNC STORAGE
import AsyncStorage
  from "@react-native-async-storage/async-storage";

// IMPORT SUPABASE
import {
  supabase,
} from "../libs/supabase";

const { width } =
  Dimensions.get("window");

export default function Login() {

  const navigation =
    useNavigation();

  const [email, setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const [showPassword,
    setShowPassword] =
    useState(false);

  const [loading,
    setLoading] =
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

  const scaleAnim =
    useRef(
      new Animated.Value(0.8)
    ).current;

  const floatingAnim =
    useRef(
      new Animated.Value(0)
    ).current;

  useEffect(() => {

    // MAIN ANIMATION
    Animated.parallel([

      Animated.timing(
        fadeAnim,
        {
          toValue: 1,
          duration: 1200,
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

      Animated.spring(
        scaleAnim,
        {
          toValue: 1,
          friction: 6,
          tension: 50,
          useNativeDriver: true,
        }
      ),

    ]).start();

    // FLOATING ANIMATION
    Animated.loop(

      Animated.sequence([

        Animated.timing(
          floatingAnim,
          {
            toValue: -15,
            duration: 2000,
            useNativeDriver: true,
          }
        ),

        Animated.timing(
          floatingAnim,
          {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }
        ),

      ])

    ).start();

  }, []);

  // LOGIN FUNCTION
  const handleLogin =
    async () => {

    // VALIDASI
    if (!email || !password) {

      Alert.alert(
        "Error",
        "Email dan Password wajib diisi"
      );

      return;
    }

    try {

      setLoading(true);

      // LOGIN SUPABASE
      const {
        data,
        error,
      } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (error) {

        Alert.alert(
          "Error",
          "Email atau Password salah"
        );

        return;
      }

      // SIMPAN TOKEN
      await AsyncStorage.setItem(
        "userData",

        JSON.stringify({
          token:
            data.session
              .access_token,
        })
      );

      // NAVIGATE KE MAIN
      navigation.replace(
        "Main"
      );

    } catch (error) {

      Alert.alert(
        "Error",
        error.message
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={styles.container}
    >

      {/* BACKGROUND CIRCLE */}
      <Animated.View
        style={[
          styles.circle1,
          {
            transform: [
              {
                translateY:
                  floatingAnim,
              },
            ],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.circle2,
          {
            transform: [
              {
                translateY:
                  floatingAnim,
              },
            ],
          },
        ]}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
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

                {
                  scale:
                    scaleAnim,
                },

              ],
            },
          ]}
        >

          {/* TOP */}
          <View style={styles.top}>

            <Text
              style={styles.logo}
            >
              Nature ID
            </Text>

            <Text
              style={styles.subtitle}
            >
              Discover beautiful
              tourism destinations 🌿
            </Text>

          </View>

          {/* CARD */}
          <View style={styles.card}>

            <Text
              style={styles.title}
            >
              Welcome Back 👋
            </Text>

            {/* EMAIL */}
            <View
              style={styles.inputBox}
            >

              <Mail
                size={20}
                color="#009688"
              />

              <TextInput
                placeholder="Enter your email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                style={styles.input}
              />

            </View>

            {/* PASSWORD */}
            <View
              style={styles.inputBox}
            >

              <Lock
                size={20}
                color="#009688"
              />

              <TextInput
                placeholder="Enter password"
                placeholderTextColor="#999"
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

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.8}
              onPress={handleLogin}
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
                  LOGIN
                </Text>

              )}

            </TouchableOpacity>

            {/* SIGNUP */}
            <View
              style={styles.footer}
            >

              <Text
                style={
                  styles.footerText
                }
              >
                Don't have account?
              </Text>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate(
                    "Signup"
                  )
                }
              >

                <Text
                  style={
                    styles.signupText
                  }
                >
                  Sign Up
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </Animated.View>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F4FFFD",
  },

  // BACKGROUND
  circle1: {
    width: 300,
    height: 300,
    borderRadius: 150,

    backgroundColor:
      "rgba(0,150,136,0.15)",

    position: "absolute",
    top: -100,
    left: -80,
  },

  circle2: {
    width: 250,
    height: 250,
    borderRadius: 125,

    backgroundColor:
      "rgba(0,150,136,0.12)",

    position: "absolute",
    bottom: -80,
    right: -60,
  },

  // CONTENT
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  top: {
    marginBottom: 40,
  },

  logo: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#009688",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
  },

  // CARD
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
    color: "#111",
    marginBottom: 30,
  },

  // INPUT
  inputBox: {
    height: 60,
    backgroundColor: "#F7F9FC",
    borderRadius: 18,

    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 18,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: "#111",
  },

  // BUTTON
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
    fontSize: 17,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  // FOOTER
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  footerText: {
    color: "#666",
  },

  signupText: {
    color: "#009688",
    fontWeight: "bold",
    marginLeft: 5,
  },
});