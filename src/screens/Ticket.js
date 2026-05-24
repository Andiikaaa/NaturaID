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
  Ticket as TicketIcon,
  MapPin,
  Calendar,
  Clock3,
  QrCode,
} from "lucide-react-native";

// =========================
// DUMMY DATA
// =========================
const ticketData = [
  {
    id: 1,
    wisata: "Bromo Mountain",
    lokasi: "Jawa Timur",
    tanggal: "20 Mei 2026",
    jam: "05:00 AM",
    gambar:
      "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?q=80&w=1200",
  },

  {
    id: 2,
    wisata: "Raja Ampat",
    lokasi: "Papua",
    tanggal: "28 Mei 2026",
    jam: "09:00 AM",
    gambar:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
  },
];

export default function Ticket() {

  const [tickets] =
    useState(ticketData);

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

        <View
          style={styles.headerContainer}
        >

          <View>

            <Text
              style={styles.smallText}
            >
              Ready To Explore
            </Text>

            <Text style={styles.header}>
              My Tickets
            </Text>

          </View>

          <TouchableOpacity
            style={styles.qrButton}
          >

            <QrCode
              size={22}
              color="#14532D"
            />

          </TouchableOpacity>

        </View>

      </Animated.View>

      {/* CONTENT */}
      <Animated.FlatList
        data={tickets}
        keyExtractor={(item) =>
          item.id.toString()
        }
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingTop: 120,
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
          <View style={styles.totalCard}>

            <View>

              <Text
                style={styles.totalText}
              >
                Active Tickets
              </Text>

              <Text
                style={
                  styles.totalNumber
                }
              >
                {tickets.length}
              </Text>

              <Text
                style={styles.heroDesc}
              >
                Your booked journeys
                are ready for adventure.
              </Text>

            </View>

            <View
              style={
                styles.ticketCircle
              }
            >

              <TicketIcon
                size={24}
                color="#fff"
              />

            </View>

          </View>
        }

        renderItem={({ item }) => (

          <TouchableOpacity
            activeOpacity={0.92}
            style={styles.ticketCard}
          >

            {/* IMAGE */}
            <Image
              source={{
                uri: item.gambar,
              }}
              style={styles.image}
            />

            {/* CONTENT */}
            <View
              style={styles.content}
            >

              <Text
                style={styles.title}
              >
                {item.wisata}
              </Text>

              {/* INFO */}
              <View
                style={
                  styles.infoContainer
                }
              >

                <View
                  style={
                    styles.infoRow
                  }
                >

                  <MapPin
                    size={14}
                    color="#166534"
                  />

                  <Text
                    style={
                      styles.infoText
                    }
                  >
                    {item.lokasi}
                  </Text>

                </View>

                <View
                  style={
                    styles.infoRow
                  }
                >

                  <Calendar
                    size={14}
                    color="#166534"
                  />

                  <Text
                    style={
                      styles.infoText
                    }
                  >
                    {item.tanggal}
                  </Text>

                </View>

                <View
                  style={
                    styles.infoRow
                  }
                >

                  <Clock3
                    size={14}
                    color="#166534"
                  />

                  <Text
                    style={
                      styles.infoText
                    }
                  >
                    {item.jam}
                  </Text>

                </View>

              </View>

              {/* CODE */}
              <View
                style={styles.codeBox}
              >

                <Text
                  style={
                    styles.codeLabel
                  }
                >
                  Ticket Code
                </Text>

                <Text
                  style={styles.code}
                >
                  TRV-
                  {item.id}
                  89KX
                </Text>

              </View>

              {/* BUTTON */}
              <TouchableOpacity
                style={
                  styles.button
                }
              >

                <Text
                  style={
                    styles.buttonText
                  }
                >
                  View Ticket
                </Text>

              </TouchableOpacity>

            </View>

            {/* CUT EFFECT */}
            <View
              style={
                styles.leftCut
              }
            />

            <View
              style={
                styles.rightCut
              }
            />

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

    zIndex: 100,

    backgroundColor: "#F2F8F4",

    paddingTop: 48,
    paddingBottom: 12,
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
    fontSize: 13,
    color: "#6B7280",
  },

  header: {
    fontSize: 30,
    fontWeight: "700",
    color: "#14532D",

    marginTop: 2,
  },

  qrButton: {
    width: 48,
    height: 48,

    borderRadius: 16,

    backgroundColor: "#fff",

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

  // HERO
  totalCard: {
    marginHorizontal: 20,

    backgroundColor: "#166534",

    borderRadius: 24,

    padding: 24,

    flexDirection: "row",

    justifyContent:
      "space-between",

    marginBottom: 20,
  },

  totalText: {
    color: "#BBF7D0",
    fontSize: 13,
  },

  totalNumber: {
    color: "#fff",

    fontSize: 42,

    fontWeight: "700",

    marginTop: 4,
  },

  heroDesc: {
    color: "#DCFCE7",

    marginTop: 10,

    lineHeight: 22,

    width: 210,
  },

  ticketCircle: {
    width: 62,
    height: 62,

    borderRadius: 31,

    backgroundColor:
      "rgba(255,255,255,0.15)",

    justifyContent: "center",
    alignItems: "center",
  },

  // TICKET CARD
  ticketCard: {
    backgroundColor: "#fff",

    borderRadius: 24,

    overflow: "hidden",

    marginHorizontal: 20,

    marginBottom: 18,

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
    height: 180,
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",

    marginBottom: 14,
  },

  // INFO
  infoContainer: {
    marginBottom: 18,
  },

  infoRow: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 10,
  },

  infoText: {
    marginLeft: 8,

    color: "#4B5563",

    fontSize: 14,
  },

  // CODE
  codeBox: {
    borderStyle: "dashed",

    borderWidth: 1.2,

    borderColor: "#D1D5DB",

    borderRadius: 18,

    paddingVertical: 14,

    alignItems: "center",
  },

  codeLabel: {
    color: "#6B7280",
    fontSize: 12,
  },

  code: {
    marginTop: 4,

    fontSize: 18,

    fontWeight: "700",

    color: "#111827",

    letterSpacing: 1.5,
  },

  // BUTTON
  button: {
    marginTop: 18,

    backgroundColor: "#166534",

    paddingVertical: 15,

    borderRadius: 18,

    alignItems: "center",
  },

  buttonText: {
    color: "#fff",

    fontWeight: "700",

    fontSize: 14,
  },

  // CUT EFFECT
  leftCut: {
    position: "absolute",

    width: 24,
    height: 24,

    borderRadius: 12,

    backgroundColor: "#F2F8F4",

    left: -12,

    top: "58%",
  },

  rightCut: {
    position: "absolute",

    width: 24,
    height: 24,

    borderRadius: 12,

    backgroundColor: "#F2F8F4",

    right: -12,

    top: "58%",
  },
});