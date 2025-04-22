import axios from "axios";

export default {
  getAllMenuItems() {
    return axios.get("/Pizzas/AllItems");
  },

  getMenuItem(id) {
    return axios.get(`/Pizzas/getItemByID/${id}`);
  },

  addMenuItem(item) {
    return axios.post("/menu", item);
  },

  updateMenuItem(id, item) {
    return axios.put(`/menu/${id}`, item);
  },

  deleteMenuItem(id) {
    return axios.delete(`/menu/${id}`);
  },
};