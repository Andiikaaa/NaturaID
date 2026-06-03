import React, {
  useState,
  useRef,
  useEffect,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Animated,
  Dimensions,
  ActivityIndicator,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  ArrowLeft,
  User,
  Mail,
  MapPin,
  Calendar,
  Ticket,
} from "lucide-react-native";

import {
  useNavigation,
} from "@react-navigation/native";

// IMPORT SUPABASE
import {
  supabase,
} from "../libs/supabase";

const { width } =
  Dimensions.get("window");

export default function BookingForm() {

  const navigation =
    useNavigation();

  const [nama, setNama] =
    useState("");

  const [email, setEmail] =
    useState("");

  // DATA WISATA
  const [wisata,
    setWisata] =
    useState({
      id: 1,
      nama_wisata:
        "Bromo Mountain",
      harga: 150000,
    });

  const [tanggal,
    setTanggal] =
    useState("");

  const [jumlahOrang,
    setJumlahOrang] =
    useState("");

  // LOADING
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

    // GET BOOKING USER
    getBooking();

  }, []);

  // HANDLE BOOKING
  const handleBooking =
    async () => {

    try {

      setLoading(true);

      // GET USER LOGIN
      const {
        data: { user },
      } =
        await supabase.auth.getUser();

      // TOTAL HARGA
      const total =
        wisata.harga *
        jumlahOrang;

      // INSERT BOOKING
      const { error } =
        await supabase
          .from("booking")
          .insert({
            user_id:
              user.id,

            wisata_id:
              wisata.id,

            tanggal_booking:
              tanggal,

            jumlah_orang:
              jumlahOrang,

            total_harga:
              total,

            status:
              "pending",
          });

      if (error)
        throw error;

      Alert.alert(
        "Success",
        "Booking berhasil"
      );

      // RESET FORM
      setNama("");
      setEmail("");
      setTanggal("");
      setJumlahOrang("");

      navigation.goBack();

    } catch (error) {

      Alert.alert(
        "Error",
        error.message
      );

    } finally {

      setLoading(false);
    }
  };

  // GET BOOKING USER
  const getBooking =
    async () => {

    const {
      data: { user },
    } =
      await supabase.auth.getUser();

    const {
      data,
      error,
    } =
      await supabase
        .from("booking")
        .select(`
          *,
          wisata (*)
        `)
        .eq(
          "user_id",
          user.id
        );

    console.log(data);
  };

  return (
    <SafeAreaView
      style={styles.container}
    >

      {/* BACKGROUND */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* HEADER */}
        <View style={styles.header}>

          <TouchableOpacity
            style={styles.backBtn}
            onPress={() =>
              navigation.goBack()
            }
          >

            <ArrowLeft
              size={22}
              color="#009688"
            />

          </TouchableOpacity>

          <Text
            style={
              styles.headerTitle
            }
          >
            Booking Wisata
          </Text>

        </View>

        {/* CONTENT */}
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

          {/* TOP */}
          <View style={styles.top}>

            <Text
              style={styles.title}
            >
              Nature ID 🌿
            </Text>

            <Text
              style={
                styles.subtitle
              }
            >
              Book your favorite
              destination easily
            </Text>

          </View>

          {/* CARD */}
          <View style={styles.card}>

            {/* NAME */}
            <View
              style={styles.inputBox}
            >

              <User
                size={20}
                color="#009688"
              />

              <TextInput
                placeholder="Full Name"
                value={nama}
                onChangeText={setNama}
                style={styles.input}
              />

            </View>

            {/* EMAIL */}
            <View
              style={styles.inputBox}
            >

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

            {/* WISATA */}
            <View
              style={styles.inputBox}
            >

              <MapPin
                size={20}
                color="#009688"
              />

              <TextInput
                placeholder="Destination"
                value={
                  wisata.nama_wisata
                }
                editable={false}
                style={styles.input}
              />

            </View>

            {/* DATE */}
            <View
              style={styles.inputBox}
            >

              <Calendar
                size={20}
                color="#009688"
              />

              <TextInput
                placeholder="Visit Date"
                value={tanggal}
                onChangeText={
                  setTanggal
                }
                style={styles.input}
              />

            </View>

            {/* TICKET */}
            <View
              style={styles.inputBox}
            >

              <Ticket
                size={20}
                color="#009688"
              />

              <TextInput
                placeholder="Ticket Amount"
                value={jumlahOrang}
                onChangeText={
                  setJumlahOrang
                }
                keyboardType="numeric"
                style={styles.input}
              />

            </View>

            {/* BUTTON */}
            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.8}
              onPress={
                handleBooking
              }
              disabled={loading}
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
                  BOOK NOW
                </Text>

              )}

            </TouchableOpacity>

          </View>

        </Animated.View>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        "#F4FFFD",
    },

    circle1: {
      width: 300,
      height: 300,
      borderRadius: 150,

      backgroundColor:
        "rgba(0,150,136,0.12)",

      position: "absolute",
      top: -100,
      left: -80,
    },

    circle2: {
      width: 220,
      height: 220,
      borderRadius: 110,

      backgroundColor:
        "rgba(0,150,136,0.10)",

      position: "absolute",
      bottom: -60,
      right: -40,
    },

    header: {
      flexDirection: "row",
      alignItems: "center",

      paddingHorizontal: 25,
      paddingTop: 15,
    },

    backBtn: {
      width: 45,
      height: 45,

      borderRadius: 15,

      backgroundColor:
        "#fff",

      justifyContent:
        "center",

      alignItems: "center",

      elevation: 4,
    },

    headerTitle: {
      fontSize: 24,
      fontWeight: "bold",

      marginLeft: 15,

      color: "#111",
    },

    content: {
      paddingHorizontal: 25,
      paddingVertical: 30,
    },

    top: {
      marginBottom: 30,
    },

    title: {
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
    },

    inputBox: {
      height: 60,

      backgroundColor:
        "#F7F9FC",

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

      color: "#111",
    },

    button: {
      height: 60,

      backgroundColor:
        "#009688",

      borderRadius: 18,

      justifyContent:
        "center",

      alignItems: "center",

      marginTop: 10,
    },

    buttonText: {
      color: "#fff",

      fontSize: 17,

      fontWeight: "bold",

      letterSpacing: 1,
    },
});