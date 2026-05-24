import axios from "axios";

const BASE_URL =
  "https://6a1316e278d0434e0d5dcaee.mockapi.io/naturaid/wisata";

export default axios.create({
  baseURL: BASE_URL,
});