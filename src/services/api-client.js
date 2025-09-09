import axios from "axios";

export default axios.create({
  baseURL: "https://phimart-ecommerce-api.vercel.app/api/v1",
});
