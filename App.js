import "react-native-gesture-handler";

import React, {
  useEffect,
} from "react";

import AsyncStorage
  from "@react-native-async-storage/async-storage";

import Router
  from "./src/navigation/Router";

export default function App() {

  // CHECK SESSION LOGIN
  useEffect(() => {
    checkLogin();
  }, []);

  // FUNCTION CHECK LOGIN
  const checkLogin =
    async () => {

    const userData =
      await AsyncStorage.getItem(
        "userData"
      );

    if (userData) {

      console.log(
        "Sudah Login"
      );

      console.log(
        "Navigate Main"
      );

    } else {

      console.log(
        "Belum Login"
      );

      console.log(
        "Navigate Login"
      );
    }
  };

  return <Router />;
}