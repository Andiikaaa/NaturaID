import React, {
  useState,
  useRef,
} from "react";

import {
  View,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  StatusBar,
  TextInput,
  Animated,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  Search,
  MapPin,
  X,
} from "lucide-react-native";

import { wisata } from "../data/wisata";

export default function Gallery() {

  const [showSearch,
    setShowSearch] =
    useState(false);

  const [search,
    setSearch] =
    useState("");

  const scrollY =
    useRef(
      new Animated.Value(0)
    ).current;

  // SEARCH FILTER
  const filteredWisata =
    wisata.filter((item) =>
      item.nama
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  // HEADER ANIMATION
  const headerTranslate =
    scrollY.interpolate({
      inputRange: [0, 120],
      outputRange: [0, -170],
      extrapolate: "clamp",
    });

  // HERO ANIMATION
  const heroOpacity =
    scrollY.interpolate({
      inputRange: [0, 100],
      outputRange: [1, 0],
      extrapolate: "clamp",
    });

  const heroTranslate =
    scrollY.interpolate({
      inputRange: [0, 100],
      outputRange: [0, -40],
      extrapolate: "clamp",
    });

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        barStyle="dark-content"
      />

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

        {/* TOP HEADER */}
        <View
          style={styles.headerContainer}
        >

          <View>

            <Text
              style={styles.smallText}
            >
              Explore Moments
            </Text>

            <Text style={styles.header}>
              Gallery
            </Text>

          </View>

          {/* SEARCH BUTTON */}
          <TouchableOpacity
            style={
              styles.searchButton
            }
            onPress={() =>
              setShowSearch(
                !showSearch
              )
            }
            activeOpacity={0.8}
          >

            {showSearch ? (

              <X
                size={20}
                color="#14532D"
              />

            ) : (

              <Search
                size={20}
                color="#14532D"
              />

            )}

          </TouchableOpacity>

        </View>

        {/* SEARCH BOX */}
        {showSearch && (

          <View
            style={styles.searchBox}
          >

            <Search
              size={18}
              color="#6B7280"
            />

            <TextInput
              placeholder="Search destination..."
              placeholderTextColor="#6B7280"
              value={search}
              onChangeText={
                setSearch
              }
              style={styles.input}
            />

          </View>

        )}

      </Animated.View>

      {/* CONTENT */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingTop: showSearch
            ? 200
            : 100,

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

        {/* HERO */}
        <Animated.View
          style={[
            styles.heroCard,
            {
              opacity:
                heroOpacity,
              transform: [
                {
                  translateY:
                    heroTranslate,
                },
              ],
            },
          ]}
        >

          <Text
            style={styles.heroSmall}
          >
            Nature Collection
          </Text>

          <Text
            style={styles.heroTitle}
          >
            Discover Indonesia
          </Text>

          <Text
            style={styles.heroDesc}
          >
            Explore beautiful moments
            from nature, beaches,
            mountains and hidden
            destinations across
            Indonesia.
          </Text>

        </Animated.View>

        {/* GALLERY */}
        <View
          style={styles.galleryContainer}
        >

          <View style={styles.masonry}>

            {/* LEFT */}
            <View
              style={styles.column}
            >

              {filteredWisata
                .filter(
                  (_, i) =>
                    i % 2 === 0
                )
                .map((
                  item,
                  index
                ) => (

                  <TouchableOpacity
                    key={item.id}
                    activeOpacity={
                      0.92
                    }
                    style={[
                      styles.card,

                      {
                        height:
                          index %
                            2 ===
                          0
                            ? 260
                            : 190,
                      },
                    ]}
                  >

                    {/* IMAGE */}
                    <Image
                      source={{
                        uri: item.gambar,
                      }}
                      style={
                        styles.image
                      }
                    />

                    {/* OVERLAY */}
                    <View
                      style={
                        styles.overlay
                      }
                    >

                      {/* CONTENT */}
                      <View
                        style={
                          styles.bottomContent
                        }
                      >

                        <Text
                          numberOfLines={
                            1
                          }
                          style={
                            styles.title
                          }
                        >
                          {item.nama}
                        </Text>

                        <View
                          style={
                            styles.locationRow
                          }
                        >

                          <MapPin
                            size={12}
                            color="#fff"
                          />

                          <Text
                            style={
                              styles.location
                            }
                          >
                            {item.lokasi}
                          </Text>

                        </View>

                      </View>

                    </View>

                  </TouchableOpacity>

                ))}

            </View>

            {/* RIGHT */}
            <View
              style={styles.column}
            >

              {filteredWisata
                .filter(
                  (_, i) =>
                    i % 2 !== 0
                )
                .map((
                  item,
                  index
                ) => (

                  <TouchableOpacity
                    key={item.id}
                    activeOpacity={
                      0.92
                    }
                    style={[
                      styles.card,

                      {
                        height:
                          index %
                            2 ===
                          0
                            ? 190
                            : 260,
                      },
                    ]}
                  >

                    {/* IMAGE */}
                    <Image
                      source={{
                        uri: item.gambar,
                      }}
                      style={
                        styles.image
                      }
                    />

                    {/* OVERLAY */}
                    <View
                      style={
                        styles.overlay
                      }
                    >

                      {/* CONTENT */}
                      <View
                        style={
                          styles.bottomContent
                        }
                      >

                        <Text
                          numberOfLines={
                            1
                          }
                          style={
                            styles.title
                          }
                        >
                          {item.nama}
                        </Text>

                        <View
                          style={
                            styles.locationRow
                          }
                        >

                          <MapPin
                            size={12}
                            color="#fff"
                          />

                          <Text
                            style={
                              styles.location
                            }
                          >
                            {item.lokasi}
                          </Text>

                        </View>

                      </View>

                    </View>

                  </TouchableOpacity>

                ))}

            </View>

          </View>

        </View>

      </Animated.ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  // CONTAINER
  container: {
    flex: 1,
    backgroundColor: "#F2F8F4",
  },

  // HEADER WRAPPER
  headerWrapper: {
    position: "absolute",

    top: 0,
    left: 0,
    right: 0,

    zIndex: 100,

    backgroundColor: "#F2F8F4",

    paddingTop: 45,
    paddingBottom: 14,
  },

  // HEADER
  headerContainer: {
    marginHorizontal: 20,

    flexDirection: "row",

    justifyContent:
      "space-between",

    alignItems: "center",
  },

  smallText: {
    color: "#6B7280",

    fontSize: 13,
  },

  header: {
    color: "#14532D",

    fontSize: 34,

    fontWeight: "700",

    marginTop: 2,
  },

  // SEARCH BUTTON
  searchButton: {
    width: 50,
    height: 50,

    borderRadius: 18,

    backgroundColor: "#FFFFFF",

    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.05,

    shadowRadius: 8,

    elevation: 3,
  },

  // SEARCH BOX
  searchBox: {
    marginHorizontal: 20,

    marginTop: 18,

    height: 56,

    borderRadius: 18,

    backgroundColor: "#FFFFFF",

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: 16,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.04,

    shadowRadius: 6,

    elevation: 2,
  },

  input: {
    flex: 1,

    color: "#111827",

    marginLeft: 10,

    fontSize: 14,
  },

  // HERO
  heroCard: {
    marginHorizontal: 20,

    backgroundColor: "#166534",

    borderRadius: 32,

    padding: 28,

    marginBottom: 22,
  },

  heroSmall: {
    color: "#BBF7D0",

    fontSize: 13,
  },

  heroTitle: {
    color: "#fff",

    fontSize: 34,

    fontWeight: "700",

    marginTop: 4,
  },

  heroDesc: {
    color: "#DCFCE7",

    marginTop: 12,

    lineHeight: 24,
  },

  // GALLERY
  galleryContainer: {
    paddingHorizontal: 20,
  },

  masonry: {
    flexDirection: "row",

    justifyContent:
      "space-between",
  },

  column: {
    width: "48%",
  },

  // CARD
  card: {
    borderRadius: 26,

    overflow: "hidden",

    marginBottom: 14,

    backgroundColor: "#D1FAE5",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.06,

    shadowRadius: 8,

    elevation: 4,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  overlay: {
    position: "absolute",

    width: "100%",
    height: "100%",

    justifyContent:
      "flex-end",

    padding: 14,

    backgroundColor:
      "rgba(0,0,0,0.18)",
  },

  // CONTENT
  bottomContent: {},

  title: {
    color: "#fff",

    fontSize: 18,

    fontWeight: "700",
  },

  locationRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 6,
  },

  location: {
    color: "#ECFDF5",

    marginLeft: 5,

    fontSize: 12,
  },
});