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

  getActiveIngredients() {
    return axios.get("/Pizzas/ActiveIngredients");
 },

  updateIngredientStatus(id){
    return axios.put(`Pizzas/UpdatedIngredient/${id}`)
  }
  
};