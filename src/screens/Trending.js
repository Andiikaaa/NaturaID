import React, {
  useState,
  useRef,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
  Animated,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  Flame,
  TrendingUp,
  MapPin,
  Star,
  Heart,
} from "lucide-react-native";

// =========================
// DUMMY DATA
// =========================
const trendingData = [
  {
    id: 1,
    nama: "Bromo Mountain",
    lokasi: "Jawa Timur",
    rating: 4.9,
    views: "12.5K",
    likes: "3.1K",
    gambar:
      "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?q=80&w=1200",
  },

  {
    id: 2,
    nama: "Raja Ampat",
    lokasi: "Papua",
    rating: 5.0,
    views: "18.9K",
    likes: "4.7K",
    gambar:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
  },

  {
    id: 3,
    nama: "Labuan Bajo",
    lokasi: "NTT",
    rating: 4.8,
    views: "10.3K",
    likes: "2.9K",
    gambar:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200",
  },
];

export default function Trending() {

  const [liked, setLiked] =
    useState([]);

  const scrollY =
    useRef(
      new Animated.Value(0)
    ).current;

  // =========================
  // ANIMATION
  // =========================
  const headerTranslate =
    scrollY.interpolate({
      inputRange: [0, 120],
      outputRange: [0, -120],
      extrapolate: "clamp",
    });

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

  // =========================
  // LIKE
  // =========================
  const toggleLike = (id) => {

    if (liked.includes(id)) {

      setLiked(
        liked.filter(
          (item) => item !== id
        )
      );

    } else {

      setLiked([
        ...liked,
        id,
      ]);

    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        barStyle="dark-content"
      />

      {/* ========================= */}
      {/* HEADER */}
      {/* ========================= */}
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

        <View style={styles.headerContainer}>

          <View>

            <Text style={styles.smallText}>
              Most Popular
            </Text>

            <Text style={styles.header}>
              Trending 🔥
            </Text>

          </View>

          <TouchableOpacity
            style={styles.trendingButton}
          >

            <TrendingUp
              size={22}
              color="#F97316"
            />

          </TouchableOpacity>

        </View>

      </Animated.View>

      {/* ========================= */}
      {/* CONTENT */}
      {/* ========================= */}
      <Animated.FlatList
        data={trendingData}
        keyExtractor={(item) =>
          item.id.toString()
        }
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingTop: 100,
          paddingHorizontal: 20,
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

        // =========================
        // HERO CARD
        // =========================
        ListHeaderComponent={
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

            <View>

              <Text
                style={styles.heroSmall}
              >
                Weekly Trending
              </Text>

              <Text
                style={styles.heroTitle}
              >
                Top Destinations
              </Text>

              <Text
                style={styles.heroDesc}
              >
                Explore amazing tourism
                destinations visited by
                travelers this week ✨
              </Text>

            </View>

            <View
              style={styles.heroCircle}
            >

              <Flame
                size={28}
                color="#fff"
              />

            </View>

          </Animated.View>
        }

        // =========================
        // CARD
        // =========================
        renderItem={({
          item,
          index,
        }) => (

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
            <View style={styles.overlay}>

              {/* TOP */}
              <View
                style={
                  styles.topRow
                }
              >

                {/* RANK */}
                <View
                  style={
                    styles.rankBox
                  }
                >

                  <Text
                    style={
                      styles.rank
                    }
                  >
                    #{index + 1}
                  </Text>

                </View>

                {/* FAVORITE */}
                <TouchableOpacity
                  style={
                    styles.favoriteButton
                  }
                  onPress={() =>
                    toggleLike(
                      item.id
                    )
                  }
                >

                  <Heart
                    size={18}
                    color="#fff"
                    fill={
                      liked.includes(
                        item.id
                      )
                        ? "#ff4d6d"
                        : "transparent"
                    }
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
                  style={styles.title}
                >
                  {item.nama}
                </Text>

                <View
                  style={
                    styles.locationRow
                  }
                >

                  <MapPin
                    size={14}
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

                {/* STATS */}
                <View
                  style={styles.statsRow}
                >

                  <View
                    style={
                      styles.statBox
                    }
                  >

                    <Text
                      style={
                        styles.statValue
                      }
                    >
                      👀 {item.views}
                    </Text>

                  </View>

                  <View
                    style={
                      styles.statBox
                    }
                  >

                    <Text
                      style={
                        styles.statValue
                      }
                    >
                      ❤️ {item.likes}
                    </Text>

                  </View>

                  <View
                    style={
                      styles.statBox
                    }
                  >

                    <Star
                      size={13}
                      color="#FFD700"
                      fill="#FFD700"
                    />

                    <Text
                      style={
                        styles.statValue
                      }
                    >
                      {item.rating}
                    </Text>

                  </View>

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

  // =========================
  // CONTAINER
  // =========================
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },

  // =========================
  // HEADER
  // =========================
  headerWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,

    zIndex: 100,

    backgroundColor: "#F6F7FB",

    paddingTop: 42,
    paddingBottom: 10,
  },

  headerContainer: {
    marginHorizontal: 20,

    flexDirection: "row",

    justifyContent:
      "space-between",

    alignItems: "center",
  },

  smallText: {
    fontSize: 14,
    color: "#8A8A8A",
  },

  header: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111",
    marginTop: 2,
  },

  trendingButton: {
    width: 52,
    height: 52,

    borderRadius: 20,

    backgroundColor: "#fff",

    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.05,
    shadowRadius: 6,

    elevation: 3,
  },

  // =========================
  // HERO
  // =========================
  heroCard: {
    backgroundColor: "#F97316",

    borderRadius: 24,

    padding: 22,

    marginBottom: 22,

    flexDirection: "row",

    justifyContent:
      "space-between",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.08,

    shadowRadius: 8,

    elevation: 4,
  },

  heroSmall: {
    color: "#FFE7D6",
    fontSize: 14,
  },

  heroTitle: {
    color: "#fff",
    fontSize: 27,
    fontWeight: "700",
    marginTop: 4,
  },

  heroDesc: {
    color: "#FFF4EC",

    marginTop: 10,

    width: 220,

    lineHeight: 22,
  },

  heroCircle: {
    width: 68,
    height: 68,

    borderRadius: 34,

    backgroundColor:
      "rgba(255,255,255,0.18)",

    justifyContent: "center",
    alignItems: "center",
  },

  // =========================
  // CARD
  // =========================
  card: {
    height: 255,

    borderRadius: 24,

    overflow: "hidden",

    marginBottom: 18,

    backgroundColor: "#fff",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.06,

    shadowRadius: 6,

    elevation: 3,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  overlay: {
    position: "absolute",

    width: "100%",
    height: "100%",

    padding: 16,

    justifyContent:
      "space-between",

    backgroundColor:
      "rgba(0,0,0,0.22)",
  },

  topRow: {
    flexDirection: "row",

    justifyContent:
      "space-between",

    alignItems: "center",
  },

  // =========================
  // TOP ACTION
  // =========================
  rankBox: {
    backgroundColor:
      "rgba(255,255,255,0.18)",

    paddingHorizontal: 14,
    paddingVertical: 8,

    borderRadius: 16,
  },

  rank: {
    color: "#fff",

    fontWeight: "700",

    fontSize: 14,
  },

  favoriteButton: {
    width: 42,
    height: 42,

    borderRadius: 21,

    backgroundColor:
      "rgba(255,255,255,0.18)",

    justifyContent: "center",
    alignItems: "center",
  },

  // =========================
  // CONTENT
  // =========================
  bottomContent: {},

  title: {
    color: "#fff",
    fontSize: 25,
    fontWeight: "700",
  },

  locationRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 5,
  },

  location: {
    marginLeft: 5,
    color: "#F3F3F3",
  },

  // =========================
  // STATS
  // =========================
  statsRow: {
    flexDirection: "row",

    marginTop: 16,
  },

  statBox: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor:
      "rgba(255,255,255,0.18)",

    paddingHorizontal: 12,
    paddingVertical: 8,

    borderRadius: 14,

    marginRight: 8,
  },

  statValue: {
    color: "#fff",

    fontWeight: "600",

    marginLeft: 4,
  },
});