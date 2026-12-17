
import axios from "axios";

const API = axios.create({
  baseURL: `${
    import.meta.env.DEV
      ? "http://localhost:5000"
      : "https://women-support-awareness-portal-1-64x7.onrender.com"
  }/api`,
});

export default API;
