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
  Star,
  Heart,
  MessageCircle,
  SlidersHorizontal,
} from "lucide-react-native";

// =========================
// DUMMY REVIEW DATA
// =========================
const reviewData = [
  {
    id: 1,
    nama: "Andi Saputra",
    wisata: "Bromo Mountain",
    review:
      "Pemandangan sunrise sangat luar biasa, wajib dikunjungi minimal sekali seumur hidup!",
    rating: 5,
    likes: 120,
    avatar:
      "https://i.pravatar.cc/200?img=11",
    image:
      "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?q=80&w=1200",
  },

  {
    id: 2,
    nama: "Salsa Putri",
    wisata: "Raja Ampat",
    review:
      "Air lautnya jernih banget dan suasananya masih sangat alami ✨",
    rating: 4.9,
    likes: 98,
    avatar:
      "https://i.pravatar.cc/200?img=32",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
  },

  {
    id: 3,
    nama: "Kevin Jonathan",
    wisata: "Labuan Bajo",
    review:
      "Tempat terbaik buat healing dan menikmati sunset bersama keluarga.",
    rating: 4.8,
    likes: 87,
    avatar:
      "https://i.pravatar.cc/200?img=15",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200",
  },
];

export default function Review() {

  const [liked, setLiked] =
    useState([]);

  const scrollY =
    useRef(
      new Animated.Value(0)
    ).current;

  // HEADER ANIMATION
  const headerTranslate =
    scrollY.interpolate({
      inputRange: [0, 120],
      outputRange: [0, -120],
      extrapolate: "clamp",
    });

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
              Traveler Stories
            </Text>

            <Text style={styles.header}>
              Reviews 💬
            </Text>

          </View>

          <TouchableOpacity
            style={styles.filterButton}
          >

            <SlidersHorizontal
              size={22}
              color="#111"
            />

          </TouchableOpacity>

        </View>

      </Animated.View>

      {/* ========================= */}
      {/* CONTENT */}
      {/* ========================= */}
      <Animated.FlatList
        data={reviewData}
        keyExtractor={(item) =>
          item.id.toString()
        }
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingTop: 105,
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

        // HERO CARD
        ListHeaderComponent={
          <View style={styles.statsCard}>

            <View>

              <Text
                style={styles.statsLabel}
              >
                Total Reviews
              </Text>

              <Text
                style={styles.statsNumber}
              >
                1.2K
              </Text>

              <Text
                style={styles.statsDesc}
              >
                Amazing stories from
                travelers around Indonesia
              </Text>

            </View>

            <View
              style={styles.starCircle}
            >

              <Star
                size={30}
                color="#fff"
                fill="#fff"
              />

            </View>

          </View>
        }

        renderItem={({ item }) => (

          <View style={styles.card}>

            {/* IMAGE */}
            <Image
              source={{
                uri: item.image,
              }}
              style={styles.image}
            />

            {/* IMAGE OVERLAY */}
            <View style={styles.imageOverlay} />

            {/* TOP CONTENT */}
            <View style={styles.topContent}>

              <View
                style={styles.ratingBox}
              >

                <Star
                  size={13}
                  color="#FFD700"
                  fill="#FFD700"
                />

                <Text
                  style={styles.rating}
                >
                  {item.rating}
                </Text>

              </View>

            </View>

            {/* BOTTOM CONTENT */}
            <View
              style={styles.bottomContent}
            >

              {/* PROFILE */}
              <View
                style={styles.profileRow}
              >

                <View
                  style={
                    styles.profileLeft
                  }
                >

                  <Image
                    source={{
                      uri: item.avatar,
                    }}
                    style={
                      styles.avatar
                    }
                  />

                  <View>

                    <Text
                      style={
                        styles.name
                      }
                    >
                      {item.nama}
                    </Text>

                    <Text
                      style={
                        styles.wisata
                      }
                    >
                      {item.wisata}
                    </Text>

                  </View>

                </View>

              </View>

              {/* REVIEW */}
              <Text
                style={styles.review}
              >
                "{item.review}"
              </Text>

              {/* ACTION */}
              <View
                style={styles.actionRow}
              >

                <TouchableOpacity
                  style={
                    styles.likeButton
                  }
                  onPress={() =>
                    toggleLike(
                      item.id
                    )
                  }
                >

                  <Heart
                    size={18}
                    color={
                      liked.includes(
                        item.id
                      )
                        ? "#ff4d6d"
                        : "#999"
                    }
                    fill={
                      liked.includes(
                        item.id
                      )
                        ? "#ff4d6d"
                        : "transparent"
                    }
                  />

                  <Text
                    style={
                      styles.likeText
                    }
                  >
                    {item.likes +
                      (liked.includes(
                        item.id
                      )
                        ? 1
                        : 0)}
                  </Text>

                </TouchableOpacity>

                <TouchableOpacity
                  style={
                    styles.commentButton
                  }
                >

                  <MessageCircle
                    size={18}
                    color="#009688"
                  />

                  <Text
                    style={
                      styles.commentText
                    }
                  >
                    Reply
                  </Text>

                </TouchableOpacity>

              </View>

            </View>

          </View>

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
    backgroundColor: "#F7F9FC",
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

    backgroundColor: "#F7F9FC",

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
    fontSize: 15,
    color: "#888",
  },

  header: {
    fontSize: 34,
    fontWeight: "800",
    color: "#111",
    marginTop: 4,
  },

  filterButton: {
    width: 58,
    height: 58,
    borderRadius: 29,

    backgroundColor: "#fff",

    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 5,
    },

    shadowOpacity: 0.05,
    shadowRadius: 10,

    elevation: 5,
  },

  // =========================
  // HERO CARD
  // =========================
  statsCard: {
    backgroundColor: "#009688",

    borderRadius: 34,

    padding: 26,

    marginBottom: 28,

    flexDirection: "row",
    justifyContent:
      "space-between",
  },

  statsLabel: {
    color: "#D7FFFA",
    fontSize: 15,
  },

  statsNumber: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "800",

    marginTop: 6,
  },

  statsDesc: {
    color: "#D7FFFA",
    marginTop: 10,
    width: 220,
    lineHeight: 22,
  },

  starCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,

    backgroundColor:
      "rgba(255,255,255,0.2)",

    justifyContent: "center",
    alignItems: "center",
  },

  // =========================
  // CARD
  // =========================
  card: {
    backgroundColor: "#fff",

    borderRadius: 34,

    overflow: "hidden",

    marginBottom: 24,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 5,
    },

    shadowOpacity: 0.06,
    shadowRadius: 10,

    elevation: 5,
  },

  image: {
    width: "100%",
    height: 240,
  },

  imageOverlay: {
    ...StyleSheet.absoluteFillObject,

    backgroundColor:
      "rgba(0,0,0,0.12)",
  },

  topContent: {
    position: "absolute",
    top: 18,
    right: 18,
  },

  // =========================
  // RATING
  // =========================
  ratingBox: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor:
      "rgba(255,255,255,0.25)",

    paddingHorizontal: 14,
    paddingVertical: 10,

    borderRadius: 20,
  },

  rating: {
    marginLeft: 5,
    color: "#fff",
    fontWeight: "700",
  },

  // =========================
  // CONTENT
  // =========================
  bottomContent: {
    padding: 20,
  },

  profileRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",

    alignItems: "center",
  },

  profileLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,

    marginRight: 14,
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111",
  },

  wisata: {
    marginTop: 4,
    color: "#777",
  },

  // =========================
  // REVIEW
  // =========================
  review: {
    marginTop: 18,

    color: "#444",

    lineHeight: 24,

    fontSize: 15,
  },

  // =========================
  // ACTION
  // =========================
  actionRow: {
    flexDirection: "row",
    marginTop: 22,
  },

  likeButton: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#FFF1F4",

    paddingHorizontal: 18,
    paddingVertical: 12,

    borderRadius: 18,

    marginRight: 12,
  },

  likeText: {
    marginLeft: 8,
    fontWeight: "700",
    color: "#111",
  },

  commentButton: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#F1FFFC",

    paddingHorizontal: 18,
    paddingVertical: 12,

    borderRadius: 18,
  },

  commentText: {
    marginLeft: 8,
    fontWeight: "700",
    color: "#009688",
  },
});