import React from "react";

import { NavigationContainer } from "@react-navigation/native";

import {
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";

import {
  createNativeStackNavigator,
} from "@react-navigation/native-stack";

import {
  Compass,
  Flame,
  MessageCircle,
  User,
} from "lucide-react-native";

// =========================
// IMPORT SCREENS
// =========================
import Explore from "../screens/Explore";
import Trending from "../screens/Trending";
import Review from "../screens/Review";
import Account from "../screens/Account";

// AUTH
import Login from "../screens/Login";
import Signup from "../screens/Signup";

// ACCOUNT DETAIL
import Favorite from "../screens/Favorite";
import Gallery from "../screens/Gallery";
import TicketScreen from "../screens/Ticket";

// BOOKING
import BookingForm from "../screens/BookingForm";

// DETAIL WISATA
import DetailWisata from "../screens/DetailWisata";

// EDIT WISATA
import EditWisata from "../screens/EditWisata";

// =========================
// NAVIGATORS
// =========================
const Tab =
  createBottomTabNavigator();

const Stack =
  createNativeStackNavigator();

// =========================
// FLOATING TAB
// =========================
function BottomTabs() {
  return (

    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        // ACTIVE COLOR
        tabBarActiveTintColor:
          "#009688",

        // INACTIVE COLOR
        tabBarInactiveTintColor:
          "#999",

        // HIDE KEYBOARD
        tabBarHideOnKeyboard:
          true,

        // FLOATING STYLE
        tabBarStyle: {

          position: "absolute",

          left: 20,
          right: 20,
          bottom: 20,

          height: 75,

          borderRadius: 30,

          backgroundColor:
            "#FFFFFF",

          paddingTop: 10,
          paddingBottom: 10,

          borderTopWidth: 0,

          elevation: 10,

          shadowColor: "#000",

          shadowOffset: {
            width: 0,
            height: 5,
          },

          shadowOpacity: 0.08,

          shadowRadius: 10,
        },

        // LABEL
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginTop: 4,
        },
      }}
    >

      {/* EXPLORE */}
      <Tab.Screen
        name="Explore"
        component={Explore}
        options={{
          tabBarLabel: "Explore",

          tabBarIcon: ({
            color,
          }) => (
            <Compass
              color={color}
              size={24}
            />
          ),
        }}
      />

      {/* TRENDING */}
      <Tab.Screen
        name="Trending"
        component={Trending}
        options={{
          tabBarLabel: "Trending",

          tabBarIcon: ({
            color,
          }) => (
            <Flame
              color={color}
              size={24}
            />
          ),
        }}
      />

      {/* REVIEW */}
      <Tab.Screen
        name="Review"
        component={Review}
        options={{
          tabBarLabel: "Review",

          tabBarIcon: ({
            color,
          }) => (
            <MessageCircle
              color={color}
              size={24}
            />
          ),
        }}
      />

      {/* ACCOUNT */}
      <Tab.Screen
        name="Account"
        component={Account}
        options={{
          tabBarLabel: "Account",

          tabBarIcon: ({
            color,
          }) => (
            <User
              color={color}
              size={24}
            />
          ),
        }}
      />

    </Tab.Navigator>
  );
}

// =========================
// ROUTER
// =========================
export default function Router() {
  return (

    <NavigationContainer>

      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >

        {/* LOGIN */}
        <Stack.Screen
          name="Login"
          component={Login}
          options={{
            animation:
              "slide_from_right",
          }}
        />

        {/* SIGNUP */}
        <Stack.Screen
          name="Signup"
          component={Signup}
          options={{
            animation:
              "slide_from_right",
          }}
        />

        {/* MAIN */}
        <Stack.Screen
          name="Main"
          component={BottomTabs}
        />

        {/* FAVORITE */}
        <Stack.Screen
          name="Favorite"
          component={Favorite}
          options={{
            animation:
              "slide_from_right",
          }}
        />

        {/* GALLERY */}
        <Stack.Screen
          name="Gallery"
          component={Gallery}
          options={{
            animation:
              "slide_from_right",
          }}
        />

        {/* TICKET */}
        <Stack.Screen
          name="Ticket"
          component={TicketScreen}
          options={{
            animation:
              "slide_from_right",
          }}
        />

        {/* DETAIL */}
        <Stack.Screen
          name="DetailWisata"
          component={DetailWisata}
          options={{
            animation:
              "slide_from_right",
          }}
        />

        {/* EDIT WISATA */}
        <Stack.Screen
          name="EditWisata"
          component={EditWisata}
          options={{
            animation:
              "slide_from_right",
          }}
        />

        {/* BOOKING */}
        <Stack.Screen
          name="Booking"
          component={BookingForm}
          options={{
            animation:
              "slide_from_right",
          }}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}