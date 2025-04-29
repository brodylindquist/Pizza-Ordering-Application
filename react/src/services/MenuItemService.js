import axios from "axios";

export default {
  getAllMenuItems() {
    return axios.get("/Pizzas/AllItems");
  },

  getMenuItem(id) {
    return axios.get(`/Pizzas/getItemByID/${id}`);
  },

  addMenuItem(item) {
    return axios.post("/Pizzas/CreateMenuItem", item);
  },

  updateMenuItem(id, item) {
    return axios.put(`/menu/${id}`, item);
  },

  getSpecialtyPizzas() {
    return axios.get(`/Pizzas/specialty`);
  },

  updateSpecialtyPizzas() {
    return axios.put(`Pizzas/specialty/${id}`)
  }



};