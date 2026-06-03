import axios from "axios";

import {
  supabase,
} from "../libs/supabase";

const BASE_URL =
  "https://6a1316e278d0434e0d5dcaee.mockapi.io/naturaid/wisata";

export const api =
  axios.create({
    baseURL: BASE_URL,
  });

// GET DATA WISATA DARI SUPABASE
export const getWisata =
  async () => {

  try {

    const {
      data,
      error,
    } =
      await supabase
        .from("wisata")
        .select("*");

    console.log(
      "DATA SUPABASE:",
      data
    );

    if (error)
      throw error;

    return data;

  } catch (error) {

    console.log(
      "ERROR:",
      error
    );

    return [];
  }
};