import axios from "axios";

export default {
  getAllMenuIngredients() {
    return axios.get("/Pizzas/AllIngredients");
  },

  getMenuIngredients(id) {
    return axios.get(`/Pizzas/getIngredientByID/${id}`);
  },

  addMenuIngredients(ingredient) {
    return axios.post("/menuIngredients", ingredient);
  },

  updateMenuIngredients(id, ingredient) {
    return axios.put(`/menuIngredients/${id}`, ingredient);
  },

};