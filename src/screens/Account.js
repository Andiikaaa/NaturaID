  import React from "react";

  import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    StatusBar,
  } from "react-native";

  import { SafeAreaView }
    from "react-native-safe-area-context";

  import {
    Settings2,
    Heart,
    MapPin,
    Star,
    ChevronRight,
    Image as ImageIcon,
    Ticket,
    LogOut,
  } from "lucide-react-native";

  import {
    useNavigation,
  } from "@react-navigation/native";

  // ASYNC STORAGE
  import AsyncStorage
    from "@react-native-async-storage/async-storage";

  // SUPABASE
  import {
    supabase,
  } from "../libs/supabase";

  export default function Account() {

    const navigation =
      useNavigation();

    // LOGOUT FUNCTION
    const handleLogout =
      async () => {

      await supabase.auth.signOut();

      await AsyncStorage.removeItem(
        "userData"
      );

      navigation.replace(
        "Login"
      );
    };

    return (
      <SafeAreaView
        style={styles.container}
      >

        <StatusBar
          barStyle="dark-content"
        />

        <ScrollView
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={{
            paddingBottom: 40,
          }}
        >

          {/* HEADER */}
          <View style={styles.header}>

            <TouchableOpacity
              style={styles.settingBtn}
            >

              <Settings2
                size={20}
                color="#111"
              />

            </TouchableOpacity>

            {/* PROFILE */}
            <Image
              source={{
                uri: "https://i.pravatar.cc/300?img=12",
              }}
              style={
                styles.profileImage
              }
            />

            <Text style={styles.name}>
              Hohoho
            </Text>

            <Text style={styles.email}>
              hohoho@email.com
            </Text>

          </View>

          {/* STATS */}
          <View
            style={styles.statsContainer}
          >

            <View
              style={styles.statCard}
            >

              <Heart
                size={20}
                color="#ff4d6d"
              />

              <Text
                style={
                  styles.statNumber
                }
              >
                24
              </Text>

              <Text
                style={
                  styles.statLabel
                }
              >
                Favorite
              </Text>

            </View>

            <View
              style={styles.statCard}
            >

              <MapPin
                size={20}
                color="#14B8A6"
              />

              <Text
                style={
                  styles.statNumber
                }
              >
                12
              </Text>

              <Text
                style={
                  styles.statLabel
                }
              >
                Visited
              </Text>

            </View>

            <View
              style={styles.statCard}
            >

              <Star
                size={20}
                color="#FACC15"
              />

              <Text
                style={
                  styles.statNumber
                }
              >
                4.9
              </Text>

              <Text
                style={
                  styles.statLabel
                }
              >
                Rating
              </Text>

            </View>

          </View>

          {/* MENU */}
          <View
            style={styles.menuContainer}
          >

            <MenuItem
              icon={
                <Heart
                  size={19}
                  color="#ff4d6d"
                />
              }
              title="My Favorites"
              onPress={() =>
                navigation.navigate(
                  "Favorite"
                )
              }
            />

            <MenuItem
              icon={
                <ImageIcon
                  size={19}
                  color="#14B8A6"
                />
              }
              title="Gallery"
              onPress={() =>
                navigation.navigate(
                  "Gallery"
                )
              }
            />

            <MenuItem
              icon={
                <Ticket
                  size={19}
                  color="#6366F1"
                />
              }
              title="My Ticket"
              onPress={() =>
                navigation.navigate(
                  "Ticket"
                )
              }
            />

          </View>

          {/* LOGOUT */}
          <TouchableOpacity
            style={styles.logoutButton}
            activeOpacity={0.8}
            onPress={handleLogout}
          >

            <LogOut
              size={18}
              color="#ff4d6d"
            />

            <Text
              style={styles.logoutText}
            >
              Logout
            </Text>

          </TouchableOpacity>

        </ScrollView>

      </SafeAreaView>
    );
  }

  // MENU ITEM
  function MenuItem({
    icon,
    title,
    onPress,
  }) {

    return (
      <TouchableOpacity
        style={styles.menuItem}
        onPress={onPress}
        activeOpacity={0.7}
      >

        <View style={styles.menuLeft}>

          <View style={styles.iconBox}>
            {icon}
          </View>

          <Text style={styles.menuTitle}>
            {title}
          </Text>

        </View>

        <ChevronRight
          size={18}
          color="#B0B0B0"
        />

      </TouchableOpacity>
    );
  }

  const styles = StyleSheet.create({

    // CONTAINER
    container: {
      flex: 1,
      backgroundColor: "#F4F7FB",
    },

    // HEADER
    header: {
      alignItems: "center",

      paddingTop: 18,
      paddingBottom: 28,
    },

    settingBtn: {
      position: "absolute",

      top: 10,
      right: 20,

      width: 46,
      height: 46,

      borderRadius: 18,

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

    profileImage: {
      width: 105,
      height: 105,

      borderRadius: 52,

      marginTop: 16,
    },

    name: {
      fontSize: 25,
      fontWeight: "700",

      marginTop: 16,

      color: "#111827",
    },

    email: {
      fontSize: 14,
      color: "#7B7B7B",

      marginTop: 5,
    },

    // STATS
    statsContainer: {
      flexDirection: "row",

      justifyContent:
        "space-between",

      marginHorizontal: 20,

      marginBottom: 24,
    },

    statCard: {
      flex: 1,

      backgroundColor: "#fff",

      marginHorizontal: 4,

      borderRadius: 20,

      paddingVertical: 18,

      alignItems: "center",

      shadowColor: "#000",

      shadowOffset: {
        width: 0,
        height: 2,
      },

      shadowOpacity: 0.04,

      shadowRadius: 6,

      elevation: 2,
    },

    statNumber: {
      fontSize: 20,

      fontWeight: "700",

      marginTop: 8,

      color: "#111827",
    },

    statLabel: {
      fontSize: 13,

      color: "#7B7B7B",

      marginTop: 4,
    },

    // MENU
    menuContainer: {
      backgroundColor: "#fff",

      marginHorizontal: 20,

      borderRadius: 24,

      paddingVertical: 8,

      shadowColor: "#000",

      shadowOffset: {
        width: 0,
        height: 2,
      },

      shadowOpacity: 0.04,

      shadowRadius: 6,

      elevation: 2,
    },

    menuItem: {
      flexDirection: "row",

      justifyContent:
        "space-between",

      alignItems: "center",

      paddingHorizontal: 18,

      paddingVertical: 18,
    },

    menuLeft: {
      flexDirection: "row",

      alignItems: "center",
    },

    iconBox: {
      width: 42,
      height: 42,

      borderRadius: 14,

      backgroundColor: "#F5F7FB",

      justifyContent: "center",
      alignItems: "center",
    },

    menuTitle: {
      marginLeft: 14,

      fontSize: 15,

      fontWeight: "600",

      color: "#111827",
    },

    // LOGOUT
    logoutButton: {
      marginHorizontal: 20,

      marginTop: 24,

      backgroundColor: "#fff",

      paddingVertical: 18,

      borderRadius: 22,

      alignItems: "center",

      justifyContent: "center",

      flexDirection: "row",

      shadowColor: "#000",

      shadowOffset: {
        width: 0,
        height: 2,
      },

      shadowOpacity: 0.04,

      shadowRadius: 6,

      elevation: 2,
    },

    logoutText: {
      marginLeft: 8,

      color: "#ff4d6d",

      fontWeight: "700",

      fontSize: 15,
    },
  });