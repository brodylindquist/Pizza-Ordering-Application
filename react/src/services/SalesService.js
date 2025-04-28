import axios from "axios";

export default {
  createSale() {
    
    return axios.post("/Pizzas/createSale");
    
  },

  getPendingSales() {
    return axios.get(`/Pizzas/pending`);
  },

  getCompletedSales() {
    return axios.get("/Pizzas/completedSales");
  },

  readySales() {
    return axios.get(`/Pizza/readySales`);
  },

  getAllsales(){
    return axios.get('/Pizza/allSales')
  }

};