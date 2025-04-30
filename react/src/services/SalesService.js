import axios from "axios";

export default {
  createSale(sale) {
    
    return axios.post("/Pizzas/createSale", sale);
    localStorage.removeItem("cart");
  },

  getPendingSales() {
    return axios.get(`/Pizzas/pending`);
  },

  getCompletedSales() {
    return axios.get("/Pizzas/completedSales");
  },

 

  getAllsales(){
    return axios.get('/Pizza/allSales')
  },

  updateSaleStatus(saleId, newStatus){
      return axios.put(`/updateSalesStatus/${saleId}}`,{
         newStatus
      })
  }

};