package com.techelevator.model;

import java.util.ArrayList;
import java.util.List;

public class Sale {


    int saleId;
    int custId;
    String customer;
    Boolean isDelivery;
    String address;
    List<Item> items;
    Double price;
    String status;


    public Sale(int saleId, int custId, String customer, Boolean isDelivery, String address, Double price, String status) {
        this.saleId = saleId;
        this.custId = custId;
        this.customer = customer;
        this.isDelivery = isDelivery;
        this.address = address;
        this.price = price;
        this.status = status;
    }

    public Sale(){

    }

    public int getSaleId() {
        return saleId;
    }

    public int getCustId() {
        return custId;
    }

    public String getCustomer() {
        return customer;
    }

    public Boolean getDelivery() {
        return isDelivery;
    }

    public String getAddress() {
        return address;
    }

    public List<Item> getItems() {
        return items;
    }

    public Double getPrice() {
        return price;
    }

    public String getStatus() {
        return status;
    }

    public void setPrice(Double price) {
        this.price = price;
    }


}
