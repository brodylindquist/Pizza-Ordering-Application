package com.techelevator.model;

import java.util.ArrayList;
import java.util.List;

public class Sale {


    int saleId;
    String address;
    List<Item> items;
    String status;


    public Sale(int saleId, String address, String status) {
        this.saleId = saleId;
        this.address = address;
        this.status = status;
        this.items = items;
    }

    public Sale() {

    }

    public int getSaleId() {
        return saleId;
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

    public void setItems(List<Item> items) {
        this.items = items;
    }
}
