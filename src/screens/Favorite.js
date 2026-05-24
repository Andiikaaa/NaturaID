import React, {
  useState,
  useRef,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  Animated,
  StatusBar,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  Search,
  Heart,
  MapPin,
  Star,
  Trash2,
  X,
} from "lucide-react-native";

import { wisata } from "../data/wisata";

export default function Favorite() {

  const [showSearch,
    setShowSearch] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const scrollY =
    useRef(
      new Animated.Value(0)
    ).current;

  // FAVORITE DATA
  const favoriteData =
    wisata.filter(
      (item) => item.favorite
    );

  // SEARCH FILTER
  const filteredFavorite =
    favoriteData.filter((item) =>
      item.nama
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  // HEADER ANIMATION
  const headerTranslate =
    scrollY.interpolate({
      inputRange: [0, 120],
      outputRange: [0, -160],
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
      outputRange: [0, -30],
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

        {/* TOP */}
        <View style={styles.header}>

          <View>

            <Text style={styles.smallText}>
              Your Collection
            </Text>

            <Text style={styles.title}>
              Favorites
            </Text>

          </View>

          {/* SEARCH BUTTON */}
          <TouchableOpacity
            style={styles.searchButton}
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

        {/* SEARCH */}
        {showSearch && (

          <View
            style={styles.searchBox}
          >

            <Search
              size={18}
              color="#999"
            />

            <TextInput
              placeholder="Search favorite..."
              placeholderTextColor="#999"
              value={search}
              onChangeText={setSearch}
              style={styles.input}
            />

          </View>

        )}

      </Animated.View>

      {/* CONTENT */}
      <Animated.FlatList
        data={filteredFavorite}
        keyExtractor={(item) =>
          item.id.toString()
        }
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingTop: showSearch
            ? 205
            : 135,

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

        // HERO
        ListHeaderComponent={
          <Animated.View
            style={[
              styles.totalCard,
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

            <View>

              <Text
                style={styles.totalText}
              >
                Total Favorite
              </Text>

              <Text
                style={
                  styles.totalNumber
                }
              >
                {
                  filteredFavorite.length
                }
              </Text>

              <Text
                style={styles.heroDesc}
              >
                Save your favorite
                destinations and
                revisit them anytime.
              </Text>

            </View>

            <View
              style={
                styles.heartCircle
              }
            >

              <Heart
                size={26}
                color="#fff"
                fill="#fff"
              />

            </View>

          </Animated.View>
        }

        renderItem={({ item }) => (

          <TouchableOpacity
            activeOpacity={0.92}
            style={styles.card}
          >

            {/* IMAGE */}
            <Image
              source={{
                uri: item.gambar,
              }}
              style={styles.image}
            />

            {/* OVERLAY */}
            <View style={styles.overlay} />

            {/* CONTENT */}
            <View
              style={styles.content}
            >

              {/* TOP */}
              <View
                style={
                  styles.topRow
                }
              >

                {/* RATING */}
                <View
                  style={
                    styles.ratingBox
                  }
                >

                  <Star
                    size={12}
                    color="#FFD700"
                    fill="#FFD700"
                  />

                  <Text
                    style={
                      styles.ratingText
                    }
                  >
                    {item.rating}
                  </Text>

                </View>

                {/* DELETE */}
                <TouchableOpacity
                  style={
                    styles.deleteButton
                  }
                >

                  <Trash2
                    size={16}
                    color="#fff"
                  />

                </TouchableOpacity>

              </View>

              {/* BOTTOM */}
              <View
                style={
                  styles.bottomContent
                }
              >

                <Text
                  style={styles.cardTitle}
                >
                  {item.nama}
                </Text>

                <View
                  style={
                    styles.locationRow
                  }
                >

                  <MapPin
                    size={13}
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

        )}
      />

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

    zIndex: 150,

    backgroundColor: "#F2F8F4",

    paddingTop: 48,
    paddingBottom: 12,
  },

  // HEADER
  header: {
    flexDirection: "row",

    justifyContent:
      "space-between",

    alignItems: "center",

    marginHorizontal: 20,
  },

  smallText: {
    color: "#6B7280",
    fontSize: 14,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#14532D",

    marginTop: 1,
  },

  // SEARCH BUTTON
  searchButton: {
    width: 48,
    height: 48,

    borderRadius: 16,

    backgroundColor: "#FFFFFF",

    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.03,

    shadowRadius: 6,

    elevation: 2,
  },

  // SEARCH
  searchBox: {
    marginHorizontal: 20,

    marginTop: 18,

    height: 54,

    borderRadius: 18,

    backgroundColor: "#fff",

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: 16,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.03,

    shadowRadius: 6,

    elevation: 2,
  },

  input: {
    flex: 1,

    marginLeft: 10,

    fontSize: 14,

    color: "#111827",
  },

  // HERO
  totalCard: {
    marginHorizontal: 20,

    backgroundColor: "#166534",

    borderRadius: 26,

    padding: 24,

    flexDirection: "row",

    justifyContent:
      "space-between",

    marginBottom: 20,
  },

  totalText: {
    color: "#BBF7D0",
    fontSize: 14,
  },

  totalNumber: {
    color: "#fff",

    fontSize: 44,

    fontWeight: "700",

    marginTop: 4,
  },

  heroDesc: {
    color: "#DCFCE7",

    marginTop: 10,

    lineHeight: 22,

    width: 220,
  },

  heartCircle: {
    width: 66,
    height: 66,

    borderRadius: 33,

    backgroundColor:
      "rgba(255,255,255,0.15)",

    justifyContent: "center",
    alignItems: "center",
  },

  // CARD
  card: {
    height: 220,

    borderRadius: 24,

    overflow: "hidden",

    marginHorizontal: 20,

    marginBottom: 16,

    backgroundColor: "#fff",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.04,

    shadowRadius: 6,

    elevation: 3,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,

    backgroundColor:
      "rgba(0,0,0,0.14)",
  },

  content: {
    position: "absolute",

    width: "100%",
    height: "100%",

    padding: 16,

    justifyContent:
      "space-between",
  },

  topRow: {
    flexDirection: "row",

    justifyContent:
      "space-between",

    alignItems: "center",
  },

  // RATING
  ratingBox: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor:
      "rgba(255,255,255,0.18)",

    paddingHorizontal: 12,
    paddingVertical: 8,

    borderRadius: 16,
  },

  ratingText: {
    color: "#fff",

    fontWeight: "600",

    marginLeft: 5,
  },

  // DELETE
  deleteButton: {
    width: 38,
    height: 38,

    borderRadius: 19,

    backgroundColor:
      "rgba(255,90,122,0.82)",

    justifyContent: "center",
    alignItems: "center",
  },

  // CONTENT
  bottomContent: {},

  cardTitle: {
    fontSize: 22,

    fontWeight: "700",

    color: "#fff",
  },

  locationRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 6,
  },

  location: {
    marginLeft: 5,

    color: "#F3F4F6",

    fontSize: 14,
  },
});