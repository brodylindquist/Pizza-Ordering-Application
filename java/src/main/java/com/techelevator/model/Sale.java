package com.techelevator.model;

import java.util.ArrayList;
import java.util.List;

public class Sale {


    int saleId;
    int customerId;
    String address;
    List<Item> items;
    String status;


    public Sale(int saleId, int custId, String address, String status) {
        this.saleId = saleId;
        this.customerId = custId;
        this.address = address;
        this.status = status;
    }

    public Sale() {

    }

    public int getSaleId() {
        return saleId;
    }

    public int getCustomerId() {
        return customerId;
    }

    public String getAddress() {
        return address;
    }

    public List<Item> getItems() {
        return items;
    }


    public String getStatus() {
        return status;
    }

    public void setSaleId(int saleId) {
        this.saleId = saleId;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
