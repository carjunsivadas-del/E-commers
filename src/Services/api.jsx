import axios from "axios";

const API = "https://fakestoreapi.com";

export const getAllProducts = () => axios.get(`${API}/products`);
export const getSingleProduct = (id) => axios.get(`${API}/products/${id}`);
