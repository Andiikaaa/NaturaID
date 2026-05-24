import React from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import {
  LinearGradient,
} from "expo-linear-gradient";

import {
  Heart,
  MapPin,
  Star,
} from "lucide-react-native";

import {
  useNavigation,
} from "@react-navigation/native";

export default function WisataCard({
  item,
  horizontal,
  isFavorite,
  onFavorite,
}) {

  const navigation =
    useNavigation();

  // =========================
  // HORIZONTAL CARD
  // =========================
  if (horizontal) {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.horizontalWrapper}
        onPress={() =>
          navigation.navigate(
            "DetailWisata",
            {
              wisataId: item.id,
            }
          )
        }
      >

        <Image
          source={{
            uri: item.gambar,
          }}
          style={styles.imageHorizontal}
        />

        <LinearGradient
          colors={[
            "transparent",
            "rgba(0,0,0,0.8)",
          ]}
          style={
            styles.overlayHorizontal
          }
        >

          <View
            style={
              styles.ratingBadgeSmall
            }
          >
            <Star
              size={12}
              color="#FFD700"
              fill="#FFD700"
            />

            <Text
              style={
                styles.ratingTextSmall
              }
            >
              {item.rating}
            </Text>
          </View>

          <Text
            numberOfLines={1}
            style={styles.titleSmall}
          >
            {item.nama}
          </Text>

          <View
            style={
              styles.locationRowSmall
            }
          >
            <MapPin
              size={12}
              color="#fff"
            />

            <Text
              numberOfLines={1}
              style={
                styles.locationSmall
              }
            >
              {item.lokasi}
            </Text>
          </View>

        </LinearGradient>

      </TouchableOpacity>
    );
  }

  // =========================
  // VERTICAL CARD
  // =========================
  return (
    <TouchableOpacity
      activeOpacity={0.95}
      style={styles.card}
      onPress={() =>
        navigation.navigate(
          "DetailWisata",
          {
            wisataId: item.id,
          }
        )
      }
    >

      <Image
        source={{
          uri: item.gambar,
        }}
        style={styles.image}
      />

      {/* Overlay */}
      <LinearGradient
        colors={[
          "transparent",
          "rgba(0,0,0,0.75)",
        ]}
        style={styles.overlay}
      >

        {/* Favorite Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={
            styles.favoriteButton
          }
          onPress={onFavorite}
        >
          <Heart
            size={20}
            color={
              isFavorite
                ? "#ff4d6d"
                : "#fff"
            }
            fill={
              isFavorite
                ? "#ff4d6d"
                : "transparent"
            }
          />
        </TouchableOpacity>

        {/* Rating */}
        <View style={styles.ratingBadge}>
          <Star
            size={14}
            color="#FFD700"
            fill="#FFD700"
          />

          <Text
            style={styles.ratingText}
          >
            {item.rating}
          </Text>
        </View>

        {/* Bottom Content */}
        <View
          style={styles.bottomContent}
        >

          <Text style={styles.title}>
            {item.nama}
          </Text>

          <View
            style={styles.locationRow}
          >
            <MapPin
              size={14}
              color="#fff"
            />

            <Text
              style={styles.location}
            >
              {item.lokasi}
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.button}
          >

            <LinearGradient
              colors={[
                "#00C9A7",
                "#009688",
              ]}
              style={
                styles.buttonGradient
              }
            >

              <Text
                style={
                  styles.buttonText
                }
              >
                Explore Now
              </Text>

            </LinearGradient>

          </TouchableOpacity>

        </View>

      </LinearGradient>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  // MAIN CARD
  card: {
    marginHorizontal: 20,
    marginBottom: 22,
    borderRadius: 30,
    overflow: "hidden",
    backgroundColor: "#fff",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 10,
    },

    shadowOpacity: 0.15,
    shadowRadius: 18,

    elevation: 10,
  },

  image: {
    width: "100%",
    height: 260,
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    justifyContent: "space-between",
    padding: 18,
  },

  favoriteButton: {
    alignSelf: "flex-end",

    width: 42,
    height: 42,

    borderRadius: 21,

    backgroundColor:
      "rgba(255,255,255,0.25)",

    justifyContent: "center",
    alignItems: "center",
  },

  ratingBadge: {
    position: "absolute",
    top: 22,
    left: 18,

    flexDirection: "row",
    alignItems: "center",

    backgroundColor:
      "rgba(255,255,255,0.25)",

    paddingHorizontal: 10,
    paddingVertical: 6,

    borderRadius: 50,
  },

  ratingText: {
    color: "#fff",
    marginLeft: 5,
    fontWeight: "700",
  },

  bottomContent: {
    marginTop: "auto",
  },

  title: {
    color: "#fff",
    fontSize: 25,
    fontWeight: "800",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  location: {
    color: "#f1f1f1",
    marginLeft: 6,
    fontSize: 14,
  },

  button: {
    marginTop: 16,
    width: 150,
    borderRadius: 30,
    overflow: "hidden",
  },

  buttonGradient: {
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 30,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },

  // HORIZONTAL CARD
  horizontalWrapper: {
    width: 190,
    height: 230,
    marginLeft: 20,

    borderRadius: 24,
    overflow: "hidden",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 8,
    },

    shadowOpacity: 0.12,
    shadowRadius: 12,

    elevation: 6,
  },

  imageHorizontal: {
    width: "100%",
    height: "100%",
  },

  overlayHorizontal: {
    position: "absolute",
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
    padding: 14,
  },

  titleSmall: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "800",
  },

  locationRowSmall: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  locationSmall: {
    color: "#f1f1f1",
    fontSize: 12,
    marginLeft: 4,
  },

  ratingBadgeSmall: {
    position: "absolute",
    top: 12,
    right: 12,

    flexDirection: "row",
    alignItems: "center",

    backgroundColor:
      "rgba(255,255,255,0.25)",

    paddingHorizontal: 8,
    paddingVertical: 5,

    borderRadius: 20,
  },

  ratingTextSmall: {
    color: "#fff",
    marginLeft: 4,
    fontWeight: "700",
    fontSize: 11,
  },
});