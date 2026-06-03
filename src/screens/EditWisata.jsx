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
  Alert,
  Image,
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

// IMAGE PICKER
import * as ImagePicker
  from "expo-image-picker";

// IMAGE MANIPULATOR
import * as ImageManipulator
  from "expo-image-manipulator";

// SUPABASE
import {
  supabase,
} from "../libs/supabase";

export default function EditWisata() {

  const navigation =
    useNavigation();

  const route =
    useRoute();

  // OPTIONAL PARAMS
  const wisataId =
    route.params?.wisataId;

  // STATE
  const [namaWisata,
    setNamaWisata] =
    useState("");

  const [lokasi,
    setLokasi] =
    useState("");

  const [deskripsi,
    setDeskripsi] =
    useState("");

  const [kategori,
    setKategori] =
    useState("");

  const [harga,
    setHarga] =
    useState("");

  const [image,
    setImage] =
    useState(null);

  const [loading,
    setLoading] =
    useState(false);

  // GET DATA EDIT
  useEffect(() => {

    if (wisataId) {
      getWisata();
    }

  }, []);

  // GET DATA
  const getWisata =
    async () => {

    try {

      setLoading(true);

      const {
        data,
        error,
      } =
        await supabase
          .from("wisata")
          .select("*")
          .eq("id", wisataId)
          .single();

      if (error)
        throw error;

      setNamaWisata(
        data.nama_wisata
      );

      setLokasi(
        data.lokasi
      );

      setDeskripsi(
        data.deskripsi
      );

      setKategori(
        data.kategori
      );

      setHarga(
        data.harga
      );

      setImage(
        data.image_url
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  // PICK IMAGE
  const handleImagePick =
    async () => {

    const permissionResult =
      await ImagePicker.requestCameraPermissionsAsync();

    if (
      !permissionResult.granted
    ) {

      Alert.alert(
        "Permission required",
        "Camera permission dibutuhkan"
      );

      return;
    }

    let result =
      await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [16, 9],
        quality: 1,
      });

    if (!result.canceled) {

      const manipulatedImage =
        await ImageManipulator.manipulateAsync(
          result.assets[0].uri,

          [
            {
              resize: {
                width: 1920,
              },
            },
          ],

          {
            compress: 1,

            format:
              ImageManipulator
                .SaveFormat.JPEG,
          }
        );

      setImage(
        manipulatedImage.uri
      );
    }
  };

  // UPLOAD DATA
  const handleUpload =
    async () => {

    try {

      setLoading(true);

      if (!image) {

        Alert.alert(
          "Error",
          "Pilih gambar terlebih dahulu"
        );

        return;
      }

      // FILENAME
      let filename =
        image.substring(
          image.lastIndexOf("/") + 1
        );

      // FETCH IMAGE
      const response =
        await fetch(image);

      const arrayBuffer =
        await response.arrayBuffer();

      // UPLOAD STORAGE
      const {
        error: uploadError,
      } =
        await supabase.storage
          .from("wisata")
          .upload(
            filename,
            arrayBuffer,
            {
              contentType:
                "image/jpeg",

              upsert: true,
            }
          );

      if (uploadError)
        throw uploadError;

      // GET URL
      const {
        data: { publicUrl },
      } =
        supabase.storage
          .from("wisata")
          .getPublicUrl(
            filename
          );

      // INSERT DATABASE
      const { error } =
        await supabase
          .from("wisata")
          .insert({
            nama_wisata:
              namaWisata,

            lokasi,

            deskripsi,

            kategori,

            harga,

            rating: 5,

            image_url:
              publicUrl,
          });

      if (error)
        throw error;

      Alert.alert(
        "Success",
        "Wisata berhasil ditambahkan"
      );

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

  // LOADING
  if (loading) {

    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#009688"
        />
      </View>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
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
            size={24}
            color="#111"
          />

        </TouchableOpacity>

        <Text style={styles.title}>
          Upload Wisata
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
            value={namaWisata}
            onChangeText={
              setNamaWisata
            }
            placeholder="Nama wisata"
          />

          {/* LOKASI */}
          <Text style={styles.label}>
            Lokasi
          </Text>

          <TextInput
            style={styles.input}
            value={lokasi}
            onChangeText={
              setLokasi
            }
            placeholder="Lokasi wisata"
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

          {/* KATEGORI */}
          <Text style={styles.label}>
            Kategori
          </Text>

          <TextInput
            style={styles.input}
            value={kategori}
            onChangeText={
              setKategori
            }
            placeholder="Kategori wisata"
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

          {/* IMAGE PREVIEW */}
          {image && (

            <Image
              source={{
                uri: image,
              }}
              style={styles.preview}
            />

          )}

          {/* BUTTON IMAGE */}
          <TouchableOpacity
            style={styles.imageBtn}
            onPress={
              handleImagePick
            }
          >

            <Text
              style={
                styles.imageBtnText
              }
            >
              Pilih Gambar
            </Text>

          </TouchableOpacity>

          {/* BUTTON UPLOAD */}
          <TouchableOpacity
            style={styles.button}
            onPress={
              handleUpload
            }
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
                Upload Wisata
              </Text>

            )}

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({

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

      backgroundColor:
        "#F5F5F5",

      justifyContent:
        "center",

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
      backgroundColor:
        "#F5F5F5",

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

    preview: {
      width: "100%",
      height: 220,

      borderRadius: 20,

      marginTop: 20,
    },

    imageBtn: {
      backgroundColor:
        "#E0F2F1",

      height: 55,

      borderRadius: 18,

      justifyContent:
        "center",

      alignItems: "center",

      marginTop: 20,
    },

    imageBtnText: {
      color: "#009688",
      fontSize: 16,
      fontWeight: "bold",
    },

    button: {
      backgroundColor:
        "#009688",

      height: 60,

      borderRadius: 20,

      justifyContent:
        "center",

      alignItems: "center",

      marginTop: 25,
    },

    buttonText: {
      color: "#fff",
      fontSize: 17,
      fontWeight: "bold",
    },
});