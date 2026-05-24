import React, {
  useState,
  useEffect,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  ArrowLeft,
  MapPin,
  Star,
  Trash2,
  Pencil,
} from "lucide-react-native";

import {
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import axios from "axios";

export default function DetailWisata() {

  const navigation =
    useNavigation();

  const route =
    useRoute();

  // AMBIL wisataId
  const { wisataId } =
    route.params;

  // STATE
  const [wisata, setWisata] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  // GET DETAIL WISATA
  const getDetailWisata =
    async () => {

    try {

      const response =
        await axios.get(
          `https://6a1316e278d0434e0d5dcaee.mockapi.io/naturaid/wisata/${wisataId}`
        );

      setWisata(
        response.data
      );

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);
    }
  };

  // USE EFFECT
  useEffect(() => {
    getDetailWisata();
  }, []);

  // DELETE DATA
  const handleDelete =
    async () => {

    try {

      await axios.delete(
        `https://6a1316e278d0434e0d5dcaee.mockapi.io/naturaid/wisata/${wisataId}`
      );

      alert(
        "Wisata berhasil dihapus"
      );

      navigation.goBack();

    } catch (error) {

      console.log(error);
    }
  };

  // LOADING
  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="blue"
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* IMAGE */}
        <ImageBackground
          source={{
            uri: wisata?.gambar,
          }}
          style={styles.image}
        >

          {/* BACK BUTTON */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() =>
              navigation.goBack()
            }
          >
            <ArrowLeft
              size={24}
              color="#111"
            />
          </TouchableOpacity>

          {/* DELETE ICON */}
          <TouchableOpacity
            style={styles.deleteIcon}
            onPress={handleDelete}
          >
            <Trash2
              size={22}
              color="#fff"
            />
          </TouchableOpacity>

        </ImageBackground>

        {/* CONTENT */}
        <View style={styles.content}>

          <Text style={styles.title}>
            {wisata?.nama}
          </Text>

          {/* LOCATION */}
          <View style={styles.locationRow}>
            <MapPin
              size={18}
              color="#888"
            />

            <Text
              style={styles.location}
            >
              {wisata?.lokasi}
            </Text>
          </View>

          {/* RATING */}
          <View style={styles.ratingRow}>
            <Star
              size={18}
              color="#FFD700"
              fill="#FFD700"
            />

            <Text
              style={styles.rating}
            >
              {wisata?.rating}
            </Text>
          </View>

          {/* DESCRIPTION */}
          <Text
            style={styles.section}
          >
            Description
          </Text>

          <Text
            style={styles.desc}
          >
            {wisata?.deskripsi}
          </Text>

          {/* BOOKING BUTTON */}
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              navigation.navigate(
                "Booking"
              )
            }
          >
            <Text
              style={
                styles.buttonText
              }
            >
              Booking Now
            </Text>
          </TouchableOpacity>

          {/* EDIT BUTTON */}
          <TouchableOpacity
            style={styles.editButton}
            onPress={() =>
              navigation.navigate(
                "EditWisata",
                {
                  wisataId:
                    wisata?.id,
                }
              )
            }
          >

            <Pencil
              size={20}
              color="#fff"
            />

            <Text
              style={styles.editText}
            >
              Edit
            </Text>

          </TouchableOpacity>

        </View>

        {/* DELETE BUTTON */}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDelete}
        >
          <Text
            style={styles.deleteText}
          >
            Delete
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  image: {
    width: "100%",
    height: 350,
    justifyContent: "flex-start",
  },

  backBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,

    backgroundColor: "#fff",

    justifyContent: "center",
    alignItems: "center",

    marginTop: 20,
    marginLeft: 20,
  },

  deleteIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,

    backgroundColor: "#FF5252",

    justifyContent: "center",
    alignItems: "center",

    position: "absolute",
    top: 20,
    right: 20,
  },

  content: {
    padding: 25,
    marginTop: -30,

    backgroundColor: "#fff",

    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#111",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },

  location: {
    marginLeft: 6,
    color: "#888",
    fontSize: 16,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },

  rating: {
    marginLeft: 6,
    fontSize: 18,
    fontWeight: "bold",
  },

  section: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 15,
  },

  desc: {
    color: "#666",
    fontSize: 16,
    lineHeight: 28,
  },

  button: {
    backgroundColor: "#009688",

    height: 60,

    borderRadius: 20,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 35,
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },

  editButton: {
    backgroundColor: "#FFA726",

    height: 60,

    borderRadius: 20,

    flexDirection: "row",

    justifyContent: "center",
    alignItems: "center",

    marginTop: 15,
  },

  editText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",

    marginLeft: 10,
  },

  deleteButton: {
    backgroundColor: "#FF4D4D",

    marginHorizontal: 25,
    marginBottom: 30,

    height: 60,

    borderRadius: 20,

    justifyContent: "center",
    alignItems: "center",
  },

  deleteText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
});