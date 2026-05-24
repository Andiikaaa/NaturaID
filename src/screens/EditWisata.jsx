import React, {
  useState,
  useEffect,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  ArrowLeft,
} from "lucide-react-native";

import {
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import axios from "axios";

export default function EditWisata() {

  const navigation =
    useNavigation();

  const route =
    useRoute();

  // AMBIL ID
  const { wisataId } =
    route.params;

  // STATE
  const [nama, setNama] =
    useState("");

  const [lokasi, setLokasi] =
    useState("");

  const [gambar, setGambar] =
    useState("");

  const [deskripsi, setDeskripsi] =
    useState("");

  const [rating, setRating] =
    useState("");

  const [harga, setHarga] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  // GET DATA
  useEffect(() => {
    getWisata();
  }, []);

  const getWisata =
    async () => {

    try {

      const response =
        await axios.get(
          `https://6a1316e278d0434e0d5dcaee.mockapi.io/naturaid/wisata/${wisataId}`
        );

      setNama(
        response.data.nama
      );

      setLokasi(
        response.data.lokasi
      );

      setGambar(
        response.data.gambar
      );

      setDeskripsi(
        response.data.deskripsi
      );

      setRating(
        response.data.rating
      );

      setHarga(
        response.data.harga
      );

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);
    }
  };

  // UPDATE DATA
  const handleUpdate =
    async () => {

    try {

      await axios.put(
        `https://6a1316e278d0434e0d5dcaee.mockapi.io/naturaid/wisata/${wisataId}`,
        {
          nama,
          lokasi,
          gambar,
          deskripsi,
          rating,
          harga,
        }
      );

      alert(
        "Data berhasil diupdate"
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

      {/* HEADER */}
      <View style={styles.header}>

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

        <Text style={styles.title}>
          Edit Wisata
        </Text>

      </View>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        <View style={styles.form}>

          {/* NAMA */}
          <Text style={styles.label}>
            Nama Wisata
          </Text>

          <TextInput
            style={styles.input}
            value={nama}
            onChangeText={setNama}
            placeholder="Nama wisata"
          />

          {/* LOKASI */}
          <Text style={styles.label}>
            Lokasi
          </Text>

          <TextInput
            style={styles.input}
            value={lokasi}
            onChangeText={setLokasi}
            placeholder="Lokasi wisata"
          />

          {/* GAMBAR */}
          <Text style={styles.label}>
            URL Gambar
          </Text>

          <TextInput
            style={styles.input}
            value={gambar}
            onChangeText={setGambar}
            placeholder="URL gambar"
          />

          {/* DESKRIPSI */}
          <Text style={styles.label}>
            Deskripsi
          </Text>

          <TextInput
            style={[
              styles.input,
              styles.textArea,
            ]}
            value={deskripsi}
            onChangeText={
              setDeskripsi
            }
            placeholder="Deskripsi wisata"
            multiline
          />

          {/* RATING */}
          <Text style={styles.label}>
            Rating
          </Text>

          <TextInput
            style={styles.input}
            value={rating}
            onChangeText={setRating}
            placeholder="Rating"
          />

          {/* HARGA */}
          <Text style={styles.label}>
            Harga
          </Text>

          <TextInput
            style={styles.input}
            value={harga}
            onChangeText={setHarga}
            placeholder="Harga wisata"
          />

          {/* BUTTON UPDATE */}
          <TouchableOpacity
            style={styles.button}
            onPress={handleUpdate}
          >
            <Text
              style={
                styles.buttonText
              }
            >
              Update Wisata
            </Text>
          </TouchableOpacity>

        </View>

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

  header: {
    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  backBtn: {
    width: 50,
    height: 50,

    borderRadius: 25,

    backgroundColor: "#F5F5F5",

    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",

    marginLeft: 15,

    color: "#111",
  },

  form: {
    paddingHorizontal: 25,
    paddingBottom: 40,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",

    marginBottom: 10,
    marginTop: 20,

    color: "#111",
  },

  input: {
    backgroundColor: "#F5F5F5",

    borderRadius: 18,

    paddingHorizontal: 18,
    paddingVertical: 16,

    fontSize: 15,

    color: "#111",
  },

  textArea: {
    height: 140,
    textAlignVertical: "top",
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
});