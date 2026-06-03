import React, {
  useEffect,
  useState,
  useRef,
} from "react";

import {
  View,
  Text,
  Animated,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  Search,
  MapPin,
  Star,
  Heart,
} from "lucide-react-native";

import {
  useNavigation,
} from "@react-navigation/native";

// IMPORT API SUPABASE
import {
  getWisata,
} from "../api/wisataApi";

export default function Explore() {

  const navigation =
    useNavigation();

  const [search, setSearch] =
    useState("");

  // STATE DATA
  const [wisata, setWisata] =
    useState([]);

  // LOADING
  const [loading, setLoading] =
    useState(true);

  // FETCH DATA
  const fetchWisata =
    async () => {

    try {

      setLoading(true);

      const data =
        await getWisata();

      console.log(
        "DATA DI EXPLORE:",
        data
      );

      setWisata(data);

    } catch (error) {

      console.log(
        "ERROR EXPLORE:",
        error
      );

    } finally {

      setLoading(false);
    }
  };

  // USE EFFECT
  useEffect(() => {
    fetchWisata();
  }, []);

  // FILTER SEARCH
  const filteredWisata =
    wisata.filter((item) =>

      item.nama_wisata
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  // ANIMATION
  const scrollY =
    useRef(
      new Animated.Value(0)
    ).current;

  const headerTranslate =
    scrollY.interpolate({
      inputRange: [0, 160],
      outputRange: [0, -180],
      extrapolate: "clamp",
    });

  const bannerOpacity =
    scrollY.interpolate({
      inputRange: [0, 120],
      outputRange: [1, 0],
      extrapolate: "clamp",
    });

  const bannerTranslate =
    scrollY.interpolate({
      inputRange: [0, 120],
      outputRange: [0, -50],
      extrapolate: "clamp",
    });

  return (
    <SafeAreaView
      style={styles.container}
    >

      {/* HEADER */}
      <Animated.View
        style={[
          styles.headerWrapper,
          {
            transform: [
              {
                translateY:
                  headerTranslate,
              },
            ],
          },
        ]}
      >

        <View style={styles.header}>

          <View>

            <Text
              style={styles.smallText}
            >
              Explore Indonesia
            </Text>

            <Text
              style={styles.title}
            >
              Nature ID 🌿
            </Text>

          </View>

          <TouchableOpacity
            style={styles.profileBtn}
            onPress={() =>
              navigation.navigate(
                "Account"
              )
            }
          >

            <Text
              style={
                styles.profileText
              }
            >
              H
            </Text>

          </TouchableOpacity>

        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>

          <Search
            size={20}
            color="#999"
          />

          <TextInput
            placeholder="Search destination..."
            value={search}
            onChangeText={setSearch}
            style={styles.input}
            placeholderTextColor="#999"
          />

        </View>

      </Animated.View>

      {/* CONTENT */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingTop: 190,
          paddingBottom: 40,
        }}
        onScroll={Animated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: scrollY,
                },
              },
            },
          ],
          {
            useNativeDriver: true,
          }
        )}
        scrollEventThrottle={16}
      >

        {/* BANNER */}
        <Animated.View
          style={[
            styles.banner,
            {
              opacity:
                bannerOpacity,

              transform: [
                {
                  translateY:
                    bannerTranslate,
                },
              ],
            },
          ]}
        >

          <Text
            style={styles.bannerTitle}
          >
            Discover Paradise ✨
          </Text>

          <Text
            style={styles.bannerDesc}
          >
            Explore beautiful tourism
            in Indonesia
          </Text>

          <TouchableOpacity
            style={styles.bannerBtn}
            onPress={() =>
              navigation.navigate(
                "Booking"
              )
            }
          >

            <Text
              style={
                styles.bannerBtnText
              }
            >
              Booking Now
            </Text>

          </TouchableOpacity>

        </Animated.View>

        {/* SECTION */}
        <View
          style={styles.sectionRow}
        >

          <Text
            style={styles.section}
          >
            Popular Destination
          </Text>

        </View>

        {/* LOADING */}
        {loading ? (

          <ActivityIndicator
            size="large"
            color="#009688"
          />

        ) : (

          <>
            {/* EMPTY */}
            {wisata.length === 0 && (

              <View
                style={
                  styles.emptyContainer
                }
              >

                <Text
                  style={
                    styles.emptyText
                  }
                >
                  Data wisata kosong
                </Text>

              </View>

            )}

            {/* MAP DATA */}
            {wisata.map(
              (
                item,
                index
              ) => (

                <TouchableOpacity
                  key={index}
                  activeOpacity={0.9}
                  style={styles.card}
                  onPress={() =>
                    navigation.navigate(
                      "DetailWisata",
                      {
                        wisataId:
                          item.id,
                      }
                    )
                  }
                >

                  {/* IMAGE */}
                  <ImageBackground
                    source={{
                      uri:
                        item.image_url,
                    }}
                    style={
                      styles.image
                    }
                    imageStyle={{
                      borderTopLeftRadius: 30,
                      borderTopRightRadius: 30,
                    }}
                  >

                    <View
                      style={
                        styles.overlay
                      }
                    />

                    {/* FAVORITE */}
                    <TouchableOpacity
                      style={
                        styles.favoriteBtn
                      }
                    >

                      <Heart
                        size={20}
                        color="#fff"
                        fill="#fff"
                      />

                    </TouchableOpacity>

                  </ImageBackground>

                  {/* CONTENT */}
                  <View
                    style={
                      styles.content
                    }
                  >

                    <View
                      style={
                        styles.rowBetween
                      }
                    >

                      <View>

                        <Text
                          style={
                            styles.cardTitle
                          }
                        >
                          {
                            item.nama_wisata
                          }
                        </Text>

                        {/* LOCATION */}
                        <View
                          style={
                            styles.locationRow
                          }
                        >

                          <MapPin
                            size={16}
                            color="#888"
                          />

                          <Text
                            style={
                              styles.location
                            }
                          >
                            {
                              item.lokasi
                            }
                          </Text>

                        </View>

                        {/* RATING */}
                        <View
                          style={
                            styles.ratingRow
                          }
                        >

                          <Star
                            size={18}
                            color="#FFD700"
                            fill="#FFD700"
                          />

                          <Text
                            style={
                              styles.rating
                            }
                          >
                            {
                              item.rating
                            }
                          </Text>

                        </View>

                      </View>

                      {/* PRICE */}
                      <View
                        style={
                          styles.priceBox
                        }
                      >

                        <Text
                          style={
                            styles.price
                          }
                        >
                          Rp {item.harga}
                        </Text>

                        <Text
                          style={
                            styles.perNight
                          }
                        >
                          /trip
                        </Text>

                      </View>

                    </View>

                  </View>

                </TouchableOpacity>

              )
            )}

          </>

        )}

      </Animated.ScrollView>

    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        "#F7F8FC",
    },

    headerWrapper: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,

      backgroundColor:
        "#F7F8FC",

      paddingHorizontal: 20,
      paddingBottom: 20,
      paddingTop: 45,
    },

    header: {
      flexDirection: "row",
      justifyContent:
        "space-between",
      alignItems: "center",
    },

    smallText: {
      color: "#999",
      fontSize: 16,
    },

    title: {
      fontSize: 36,
      fontWeight: "bold",
      color: "#111",
    },

    profileBtn: {
      width: 55,
      height: 55,
      borderRadius: 27,

      backgroundColor:
        "#009688",

      justifyContent:
        "center",

      alignItems: "center",
    },

    profileText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 18,
    },

    searchBox: {
      height: 58,
      backgroundColor:
        "#fff",

      borderRadius: 20,

      flexDirection: "row",
      alignItems: "center",

      paddingHorizontal: 18,
      marginTop: 20,
    },

    input: {
      flex: 1,
      marginLeft: 12,
      fontSize: 15,
      color: "#111",
    },

    banner: {
      marginHorizontal: 20,
      backgroundColor:
        "#009688",

      borderRadius: 35,
      padding: 30,
      marginBottom: 30,
    },

    bannerTitle: {
      color: "#fff",
      fontSize: 32,
      fontWeight: "bold",
    },

    bannerDesc: {
      color: "#D9FFFA",
      fontSize: 16,
      marginTop: 10,
      lineHeight: 24,
    },

    bannerBtn: {
      marginTop: 25,
      backgroundColor:
        "#fff",

      height: 55,
      borderRadius: 18,

      justifyContent:
        "center",

      alignItems: "center",
    },

    bannerBtnText: {
      color: "#009688",
      fontWeight: "bold",
      fontSize: 16,
    },

    sectionRow: {
      marginHorizontal: 20,
      marginBottom: 18,
    },

    section: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#111",
    },

    emptyContainer: {
      alignItems: "center",
      marginTop: 40,
    },

    emptyText: {
      fontSize: 16,
      color: "#777",
    },

    card: {
      backgroundColor: "#fff",
      borderRadius: 30,
      overflow: "hidden",

      marginHorizontal: 20,
      marginBottom: 25,
    },

    image: {
      width: "100%",
      height: 240,
    },

    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor:
        "rgba(0,0,0,0.15)",
    },

    favoriteBtn: {
      width: 50,
      height: 50,
      borderRadius: 25,

      backgroundColor:
        "rgba(255,255,255,0.25)",

      justifyContent:
        "center",

      alignItems: "center",

      alignSelf: "flex-end",

      margin: 18,
    },

    content: {
      padding: 22,
    },

    rowBetween: {
      flexDirection: "row",
      justifyContent:
        "space-between",
      alignItems: "center",
    },

    cardTitle: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#111",
    },

    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 10,
    },

    location: {
      marginLeft: 6,
      color: "#888",
      fontSize: 16,
    },

    ratingRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 10,
    },

    rating: {
      marginLeft: 6,
      fontSize: 18,
      fontWeight: "bold",
      color: "#111",
    },

    priceBox: {
      alignItems: "flex-end",
    },

    price: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#009688",
    },

    perNight: {
      color: "#888",
      marginTop: 4,
    },
});