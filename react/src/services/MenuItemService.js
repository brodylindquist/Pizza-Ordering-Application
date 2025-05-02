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
    return axios.put(`/Pizzas/menu/${id}`, item);
  },

  getSpecialtyPizzas() {
    return axios.get(`/Pizzas/SpecialtyItems`);
  },

  getActiveItems() {
    return axios.get("/Pizzas/ActiveItems");
 },

  updateSpecialtyPizzas(id) {
    return axios.put(`Pizzas/update/${id}`);
  }



};