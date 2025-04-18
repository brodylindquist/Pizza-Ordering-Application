import axios from "axios";

const MenuItemService = {
  getAllMenuItems() {
    return axios.get("/menu");
  },

  getMenuItem(id) {
    return axios.get(`/menu/${id}`);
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